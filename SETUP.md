# Form Email Setup Instructions

Your form is now configured to submit to your email using Formspree. Follow these steps to complete the setup:

## Step 1: Create a Formspree Account

1. Go to [https://formspree.io](https://formspree.io)
2. Sign up for a free account (allows 50 submissions/month)
3. Verify your email address

## Step 2: Create a New Form

1. Click "New Form" in your Formspree dashboard
2. Give it a name (e.g., "Victorian Calling Cards Signup")
3. Copy your form endpoint URL (it will look like: `https://formspree.io/f/xyzabc123`)

## Step 3: Update Your HTML

1. Open `index.html`
2. Find line 41: `<form id="signup-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">`
3. Replace `YOUR_FORM_ID` with your actual Formspree form ID from step 2

Example:
```html
<form id="signup-form" action="https://formspree.io/f/xyzabc123" method="POST">
```

## Step 4: Configure Email Recipients (Optional)

In your Formspree dashboard, you can:
- Add multiple email recipients (sharif and aileen's emails)
- Set up email notifications
- Customize the confirmation email sent to users
- Add reCAPTCHA spam protection
- Export submissions to a spreadsheet

## Step 5: Test Your Form

1. Open your website
2. Fill out the form with test data
3. Submit the form
4. Check your email for the submission

## Alternative: Use EmailJS (No Backend Required)

If you prefer a different service, you can use EmailJS which works entirely client-side:

1. Go to [https://www.emailjs.com](https://www.emailjs.com)
2. Create an account and set up an email service
3. Create an email template
4. Update the JavaScript to use EmailJS SDK

Let me know if you'd like me to set up EmailJS instead!

## Current Setup

✅ Form has proper validation
✅ Form submits via AJAX (no page reload)
✅ Success/error feedback to users
✅ Form resets after successful submission
✅ Button disabled during submission to prevent double-submits
