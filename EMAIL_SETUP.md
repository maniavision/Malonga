# Email Configuration Setup

## Prerequisites
- Node.js installed on your machine
- Gmail account

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Gmail App Password

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable "2-Step Verification" if not already enabled
3. Look for "App passwords" option
4. Select "Mail" and "Windows Computer" (or your device)
5. Google will generate a 16-character password
6. Copy this password

### 3. Configure Environment Variables

Edit the `.env` file in the project root:

```
GMAIL_USER=your-gmail-email@gmail.com
GMAIL_PASSWORD=your-16-character-app-password
PORT=3000
```

**Important:** 
- Replace `your-gmail-email@gmail.com` with your actual Gmail address
- Replace `your-16-character-app-password` with the password from step 2
- Do NOT use your regular Gmail password

### 4. Start the Server

For development (with auto-reload):
```bash
npm run dev
```

For production:
```bash
npm start
```

The server will start on `http://localhost:3000`

### 5. Test the Contact Form

1. Open your website in a browser
2. Scroll to the "Contact" section
3. Fill out the form and submit
4. You should receive:
   - An email at `contact@avocatshm.com` with the form data
   - A confirmation email at the user's email address

## Troubleshooting

**Error: "Invalid login credentials"**
- Make sure you're using an App Password, not your regular Gmail password
- Verify the email address in `.env` is correct
- Ensure 2-Step Verification is enabled on your Google Account

**Error: "Less secure apps"**
- You should be using App Passwords, which bypasses this issue
- If using a regular Gmail password, enable "Less secure app access"

**Form not sending**
- Check browser console (F12) for error messages
- Ensure the Node.js server is running
- Verify the endpoint is accessible at `localhost:3000/api/contact`

## Deployment Notes

When deploying to production:
1. Set environment variables on your hosting platform
2. Use a more robust email service like SendGrid or Mailgun for high volume
3. Consider rate limiting on the `/api/contact` endpoint
4. Add validation and sanitization for user inputs

## Email Recipient

All form submissions are sent to: **contact@avocatshm.com**

You can modify the recipient email in `server.js` line 42 if needed.
