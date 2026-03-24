# 🚨 Contact Form Troubleshooting Guide

## Quick Fix Steps

### 1. Start the Backend Server

```bash
cd backend
./start-dev.sh
```

If the script doesn't work, try manually:

```bash
cd backend
npm install
node test-config.js  # Test configuration
npm run dev          # Start server
```

### 2. Check Server Status

Open browser and visit: `http://localhost:3001/api/health`

You should see:

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-01-18T..."
}
```

### 3. Common Issues & Solutions

#### ❌ "Failed to send message" Error

**Cause**: Backend server not running or wrong URL

**Solution**:

1. Make sure backend is running on port 3001
2. Check browser console for exact error
3. Verify frontend is calling correct API URL

#### ❌ Gmail Authentication Error

**Cause**: Invalid app password or 2FA not enabled

**Solution**:

1. Enable 2-Factor Authentication on Gmail
2. Generate new App Password: [Google Account Settings](https://myaccount.google.com/) → Security → App passwords
3. Update `.env` file with new password (16 characters, no spaces)

#### ❌ CORS Error

**Cause**: Frontend and backend on different ports

**Solution**: Already fixed - server now accepts requests from localhost:3000, 3001, 3002

#### ❌ Network Error

**Cause**: Firewall or network blocking requests

**Solution**:

1. Try different port: Change `PORT=3002` in `.env`
2. Disable firewall temporarily
3. Check if antivirus is blocking Node.js

### 4. Testing Steps

#### Test 1: Backend Health

```bash
curl http://localhost:3001/api/health
```

#### Test 2: Contact Form API

```bash
curl -X POST http://localhost:3001/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "message": "Test message"
  }'
```

#### Test 3: Email Configuration

```bash
cd backend
node test-config.js
```

### 5. Debug Logs

When you start the server, you should see:

```
🚀 Server running on port 3001
📡 Health check: http://localhost:3001/api/health
📧 Contact endpoint: http://localhost:3001/api/contact
📧 Email configured for: parvaggarwal130@gmail.com
🤖 Telegram configured: true
```

### 6. Frontend Debug

Open browser console when submitting form. Look for:

- Network requests to `localhost:3001/api/contact`
- Any error messages
- Response status codes

### 7. Environment Variables

Your `.env` should look like:

```env
EMAIL_USER=parvaggarwal130@gmail.com
EMAIL_APP_PASSWORD=abcd efgh ijkl mnop  # 16 chars with spaces
TELEGRAM_BOT_TOKEN=123456789:ABC...     # Optional
TELEGRAM_CHAT_ID=123456789              # Optional
PORT=3001
```

### 8. Still Not Working?

1. **Restart everything**:

   ```bash
   # Stop backend (Ctrl+C)
   # Restart backend
   cd backend && npm run dev

   # Restart React app
   npm start
   ```

2. **Check different browser**: Try Chrome, Firefox, Safari

3. **Try incognito mode**: Rules out browser cache issues

4. **Check email spam folder**: Auto-replies might be filtered

5. **Test with different email**: Use non-Gmail email as sender

### 9. Manual Email Test (If all else fails)

You can test email directly:

```bash
cd backend
node -e "
const nodemailer = require('nodemailer');
require('dotenv').config();
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_APP_PASSWORD }
});
transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: process.env.EMAIL_USER,
  subject: 'Test Email',
  text: 'Test message from portfolio backend'
}).then(() => console.log('✅ Email sent')).catch(console.error);
"
```

---

## Need Help?

If you're still having issues:

1. Check the terminal output for specific error messages
2. Look at browser console for network errors
3. Try the manual email test above
4. The contact form will gracefully degrade - users can still email you directly

The most common issue is simply that the backend server isn't running! 🚀
