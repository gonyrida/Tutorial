# Newsletter Subscription Integration Examples

This document provides complete code examples for implementing newsletter subscription functionality in both frontend and backend applications.

## Frontend Integration (React + TypeScript)

### 1. Newsletter Subscription Component

```tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface NewsletterSubscriptionProps {
  className?: string;
  showTitle?: boolean;
  compact?: boolean;
}

export const NewsletterSubscription = ({ 
  className = "", 
  showTitle = true, 
  compact = false 
}: NewsletterSubscriptionProps) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error" | "duplicate">("idle");
  const { toast } = useToast();
  const { user } = useAuth();

  // Pre-fill email if user is logged in
  useState(() => {
    if (user?.email) {
      setEmail(user.email);
      setName(user.user_metadata?.full_name || "");
    }
  });

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast({
        title: "Email required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }

    if (!validateEmail(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setStatus("idle");

    try {
      // Check if subscriber already exists
      const { data: existingSubscriber } = await supabase
        .from("newsletter_subscribers")
        .select("id, email")
        .eq("email", email.toLowerCase().trim())
        .single();

      if (existingSubscriber) {
        setStatus("duplicate");
        toast({
          title: "Already subscribed!",
          description: "You are already subscribed to our newsletter.",
          variant: "default",
        });
        return;
      }

      // Insert new subscriber
      const { error } = await supabase
        .from("newsletter_subscribers")
        .insert({
          email: email.toLowerCase().trim(),
          name: name.trim() || null,
          user_id: user?.id || null,
          is_active: true,
        });

      if (error) {
        throw error;
      }

      setStatus("success");
      toast({
        title: "Thanks for subscribing!",
        description: "You'll receive updates about new resources and features.",
      });

      // Reset form
      setEmail("");
      setName("");
    } catch (error: any) {
      console.error("Newsletter subscription error:", error);
      setStatus("error");
      toast({
        title: "Subscription failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Component JSX here...
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="newsletter-name">Name (Optional)</Label>
        <Input
          id="newsletter-name"
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={loading}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="newsletter-email">Email Address *</Label>
        <Input
          id="newsletter-email"
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          required
        />
      </div>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Subscribing..." : "Subscribe to Newsletter"}
      </Button>
    </form>
  );
};
```

### 2. Contact Form with Email Validation

```tsx
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  // Pre-fill form if user is logged in
  useState(() => {
    if (user?.email) {
      setFormData(prev => ({
        ...prev,
        email: user.email || "",
        name: user.user_metadata?.full_name || ""
      }));
    }
  });

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Validate email
    if (!validateEmail(formData.email)) {
      alert("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    try {
      // Save contact message to database
      const { error } = await supabase
        .from("contact_messages")
        .insert({
          name: formData.name.trim(),
          email: formData.email.toLowerCase().trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          user_id: user?.id || null,
          status: "pending"
        });

      if (error) {
        throw error;
      }

      alert("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error: any) {
      console.error("Contact form error:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Your name"
        value={formData.name}
        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
        required
        disabled={loading}
      />
      <input
        type="email"
        placeholder="your@email.com"
        value={formData.email}
        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
        required
        disabled={loading}
      />
      <input
        type="text"
        placeholder="Subject"
        value={formData.subject}
        onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
        required
        disabled={loading}
      />
      <textarea
        placeholder="Your message"
        value={formData.message}
        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
        required
        disabled={loading}
        rows={4}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
};
```

## Backend Integration (Node.js + Express)

### 1. Express Server with Newsletter API

```javascript
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors());
app.use(express.json());

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// Email transporter (using Gmail as example)
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Newsletter subscription endpoint
app.post('/api/newsletter/subscribe', async (req, res) => {
  try {
    const { email, name } = req.body;

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Check if subscriber already exists
    const { data: existingSubscriber } = await supabase
      .from('newsletter_subscribers')
      .select('id')
      .eq('email', email.toLowerCase())
      .single();

    if (existingSubscriber) {
      return res.status(409).json({ 
        message: 'You are already subscribed!',
        duplicate: true 
      });
    }

    // Insert new subscriber
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({
        email: email.toLowerCase(),
        name: name || null,
        is_active: true
      });

    if (error) {
      throw error;
    }

    // Send confirmation email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Welcome to our Newsletter!',
      html: `
        <h2>Thanks for subscribing!</h2>
        <p>Hi ${name || 'there'},</p>
        <p>You've successfully subscribed to our newsletter. You'll receive updates about new resources and features.</p>
        <p>Best regards,<br>The Tutorial Assistance Team</p>
      `
    });

    res.json({ 
      success: true, 
      message: 'Thanks for subscribing!' 
    });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    res.status(500).json({ error: 'Subscription failed' });
  }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Save contact message
    const { error } = await supabase
      .from('contact_messages')
      .insert({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        subject: subject.trim(),
        message: message.trim(),
        status: 'pending'
      });

    if (error) {
      throw error;
    }

    // Send notification email to admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: `New Contact Message: ${subject}`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>From:</strong> ${name} (${email})</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    });

    // Send confirmation email to user
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Message Received - Tutorial Assistance',
      html: `
        <h2>Message Received</h2>
        <p>Hi ${name},</p>
        <p>Thank you for contacting us! We've received your message about "${subject}" and will get back to you within 24 hours.</p>
        <p>Best regards,<br>The Tutorial Assistance Team</p>
      `
    });

    res.json({ 
      success: true, 
      message: 'Message sent successfully!' 
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Newsletter broadcast endpoint (admin only)
app.post('/api/newsletter/broadcast', async (req, res) => {
  try {
    const { subject, content } = req.body;
    const adminKey = req.headers['x-admin-key'];

    if (adminKey !== process.env.ADMIN_KEY) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    // Get all active subscribers
    const { data: subscribers } = await supabase
      .from('newsletter_subscribers')
      .select('email, name')
      .eq('is_active', true);

    if (!subscribers || subscribers.length === 0) {
      return res.json({ message: 'No subscribers found' });
    }

    // Send email to all subscribers
    const emailPromises = subscribers.map(subscriber => 
      transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: subscriber.email,
        subject: subject,
        html: `
          <h2>${subject}</h2>
          <p>Hi ${subscriber.name || 'there'},</p>
          <div>${content}</div>
          <hr>
          <p><small>You're receiving this because you subscribed to our newsletter. <a href="${process.env.UNSUBSCRIBE_URL}?email=${subscriber.email}">Unsubscribe</a></small></p>
        `
      })
    );

    await Promise.all(emailPromises);

    res.json({ 
      success: true, 
      message: `Newsletter sent to ${subscribers.length} subscribers` 
    });
  } catch (error) {
    console.error('Newsletter broadcast error:', error);
    res.status(500).json({ error: 'Failed to send newsletter' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

## Database Schema (SQL)

### 1. Newsletter Subscribers Table

```sql
CREATE TABLE newsletter_subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX idx_newsletter_subscribers_email ON newsletter_subscribers(email);
CREATE INDEX idx_newsletter_subscribers_user_id ON newsletter_subscribers(user_id);
CREATE INDEX idx_newsletter_subscribers_active ON newsletter_subscribers(is_active);
```

### 2. Contact Messages Table

```sql
CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX idx_contact_messages_email ON contact_messages(email);
CREATE INDEX idx_contact_messages_user_id ON contact_messages(user_id);
CREATE INDEX idx_contact_messages_status ON contact_messages(status);
```

## Environment Variables

Create a `.env` file with the following variables:

```env
# Database
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_supabase_service_key

# Email Configuration
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
ADMIN_EMAIL=admin@yourdomain.com

# Security
ADMIN_KEY=your_secure_admin_key

# URLs
UNSUBSCRIBE_URL=https://yourdomain.com/unsubscribe
```

## Security Best Practices

1. **Email Validation**: Always validate email format on both frontend and backend
2. **Rate Limiting**: Implement rate limiting to prevent spam
3. **Input Sanitization**: Sanitize all user inputs
4. **Environment Variables**: Never expose API keys in frontend code
5. **HTTPS**: Always use HTTPS in production
6. **Database Security**: Use Row Level Security (RLS) policies

## Usage Examples

### Frontend Usage

```tsx
// In your React component
import { NewsletterSubscription } from './components/NewsletterSubscription';

function App() {
  return (
    <div>
      <h1>My Website</h1>
      <NewsletterSubscription />
    </div>
  );
}
```

### Backend Usage

```javascript
// Start the server
node server.js

// Test endpoints
curl -X POST http://localhost:3000/api/newsletter/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","name":"John Doe"}'

curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","subject":"Hello","message":"Test message"}'
```

This implementation provides a complete newsletter subscription system with duplicate handling, email validation, and proper error handling.
