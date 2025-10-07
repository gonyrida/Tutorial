// Deno is available at runtime in Supabase Edge Functions; declare for editor types
// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare const Deno: any
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  user_id?: string;
}

interface NewsletterData {
  subject: string;
  content: string;
  subscribers: Array<{ email: string; name?: string }>;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    )

    const { type, data } = await req.json()

    switch (type) {
      case 'contact_message':
        await handleContactMessage(data as ContactMessage)
        break
      case 'newsletter':
        await handleNewsletter(data as NewsletterData)
        break
      default:
        throw new Error('Invalid email type')
    }

    return new Response(
      JSON.stringify({ success: true }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )
  } catch (error) {
    console.error('Email service error:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400 
      }
    )
  }
})

// Helper: parse admin emails from env (CSV), with sensible defaults
function getAdminEmails(): string[] {
  const envList = (Deno.env.get('ADMIN_EMAILS') || '').split(',')
    .map(e => e.trim())
    .filter(Boolean)
  if (envList.length > 0) return envList
  // Fallback to known addresses if not configured
  return [
    'optionlolo22@gmail.com',
  ]
}

// Helper: send email via Resend if configured; otherwise log
async function sendEmail(to: string, subject: string, html: string) {
  const apiKey = Deno.env.get('RESEND_API_KEY')
  const from = Deno.env.get('RESEND_FROM') || 'no-reply@tutorialassistance.com'

  if (!apiKey) {
    console.log('[Email disabled] Would send to:', { to, subject })
    return { mocked: true }
  }

  const resp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from, to, subject, html }),
  })

  if (!resp.ok) {
    const text = await resp.text()
    throw new Error(`Resend error (${resp.status}): ${text}`)
  }

  return await resp.json()
}

async function handleContactMessage(data: ContactMessage) {
  console.log('Contact message received:', {
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message
  })

  const adminHtml = `
    <h2>New Contact Message Received</h2>
    <p><strong>From:</strong> ${data.name} (${data.email})</p>
    <p><strong>Subject:</strong> ${data.subject}</p>
    <p><strong>Message:</strong></p>
    <p>${data.message}</p>
    <hr>
    <p><small>Sent via Tutorial Assistance contact form.</small></p>
  `

  const userHtml = `
    <h2>Thanks for contacting Tutorial Assistance!</h2>
    <p>Hi ${data.name},</p>
    <p>We've received your message about "${data.subject}" and will get back to you within 24 hours.</p>
    <p>Best regards,<br/>The Tutorial Assistance Team</p>
  `

  const admins = getAdminEmails()

  // Send to admins (best-effort)
  for (const admin of admins) {
    try {
      await sendEmail(admin, `New Contact: ${data.subject}`, adminHtml)
    } catch (err) {
      console.error('Failed to send admin email to', admin, err)
    }
  }

  // Send confirmation to user (best-effort)
  if (data.email) {
    try {
      await sendEmail(data.email, 'We received your message', userHtml)
    } catch (err) {
      console.error('Failed to send user confirmation', err)
    }
  }
}

async function handleNewsletter(data: NewsletterData) {
  console.log('Newsletter broadcast:', {
    subject: data.subject,
    subscriberCount: data.subscribers.length
  })

  // Example newsletter template
  const newsletterTemplate = `
    ${data.content}
    
    ---
    You're receiving this because you subscribed to Tutorial Assistance newsletter.
    Unsubscribe: [unsubscribe link]
  `

  // TODO: Implement actual email sending to all subscribers
  console.log('Newsletter template:', newsletterTemplate)
}
