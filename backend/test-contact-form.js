#!/usr/bin/env node

// Test script for contact form functionality
import https from 'https';
import http from 'http';

const testData = {
  name: "Test User",
  email: "test@example.com", 
  subject: "Email Test - optionlolo22@gmail.com",
  message: "This is a test message to verify that optionlolo22@gmail.com receives contact form emails. If you receive this, the email system is working!"
};

console.log('🧪 Testing Contact Form...');
console.log('📧 Expected recipient: optionlolo22@gmail.com');
console.log('');

// Test the contact form endpoint
function testContactForm() {
  const postData = JSON.stringify(testData);
  
  const options = {
    hostname: 'localhost',
    port: 8080,
    path: '/api/contact', // This might be different based on your setup
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  console.log('📤 Sending test contact form data...');
  console.log('Data:', testData);
  console.log('');

  const req = http.request(options, (res) => {
    console.log(`📨 Response Status: ${res.statusCode}`);
    console.log(`📨 Response Headers:`, res.headers);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('📨 Response Body:', data);
      console.log('');
      
      if (res.statusCode === 200) {
        console.log('✅ Contact form submission successful!');
        console.log('📧 Check optionlolo22@gmail.com for the test email');
        console.log('');
        console.log('🔍 Next steps:');
        console.log('1. Check your email inbox at optionlolo22@gmail.com');
        console.log('2. If no email received, check Supabase function logs');
        console.log('3. Verify RESEND_API_KEY is set in Supabase Dashboard');
      } else {
        console.log('❌ Contact form submission failed');
        console.log('🔍 Check your application logs for errors');
      }
    });
  });

  req.on('error', (e) => {
    console.error('❌ Request failed:', e.message);
    console.log('');
    console.log('💡 This might mean:');
    console.log('1. Frontend is not running on port 8080');
    console.log('2. Contact form API endpoint is different');
    console.log('3. CORS issues');
    console.log('');
    console.log('🔧 Manual testing steps:');
    console.log('1. Go to http://localhost:8080');
    console.log('2. Navigate to Contact page');
    console.log('3. Fill out the form with test data');
    console.log('4. Submit and check optionlolo22@gmail.com');
  });

  req.write(postData);
  req.end();
}

// Alternative: Provide manual testing instructions
function manualTestInstructions() {
  console.log('📋 Manual Testing Instructions:');
  console.log('');
  console.log('1. Open your browser and go to: http://localhost:8080');
  console.log('2. Navigate to the Contact page');
  console.log('3. Fill out the form with:');
  console.log(`   Name: ${testData.name}`);
  console.log(`   Email: ${testData.email}`);
  console.log(`   Subject: ${testData.subject}`);
  console.log(`   Message: ${testData.message}`);
  console.log('4. Submit the form');
  console.log('5. Check the browser console for any errors');
  console.log('6. Check optionlolo22@gmail.com for the email');
  console.log('');
  console.log('🔍 What to look for:');
  console.log('✅ Success message appears');
  console.log('✅ No console errors');
  console.log('✅ Email received at optionlolo22@gmail.com');
  console.log('❌ If "[Email disabled]" appears in logs, RESEND_API_KEY is not set');
}

// Run the test
console.log('🚀 Starting contact form test...');
console.log('');

// First try automated test, then provide manual instructions
testContactForm();

setTimeout(() => {
  console.log('');
  console.log('=' .repeat(60));
  manualTestInstructions();
}, 2000);
