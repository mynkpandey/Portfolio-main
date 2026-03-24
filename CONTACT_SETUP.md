# Contact Form Quick Start Guide

## 🚀 What's Been Created

✅ **ContactPage.tsx** - Beautiful contact form with your dark theme
✅ **Backend API** - Node.js server with Nodemailer and Telegram integration
✅ **Email Templates** - Beautiful HTML emails for notifications and auto-replies
✅ **Security** - Rate limiting, CORS, input validation
✅ **Navigation** - Integrated into your portfolio's SPA navigation

## 📋 Quick Setup (5 minutes)

### 1. Start the Backend Server

```bash
cd backend
cp .env.example .env
npm run dev
```

### 2. Configure Email (Gmail)

Edit `backend/.env`:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_APP_PASSWORD=your-app-password
```

**Get App Password:**

1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Security → 2-Step Verification → App passwords
3. Generate password for "Mail"

### 3. Test the Contact Form

1. Start your React app: `npm start`
2. Navigate to Contact page via the floating dock
3. Fill out and submit the test form
4. Check your email for notifications!

## 🤖 Optional: Telegram Notifications

Add to `backend/.env`:

```env
TELEGRAM_BOT_TOKEN=123456789:ABCdef...
TELEGRAM_CHAT_ID=123456789
```

**Setup:**

1. Message [@BotFather](https://t.me/BotFather) → `/newbot`
2. Get chat ID from [@userinfobot](https://t.me/userinfobot)

## 🌐 Navigation

The contact page is now integrated into your portfolio:

- Click the **Mail icon** in the floating dock
- **"Back to Home"** button returns to main portfolio
- All animations and themes match your existing design

## ✨ Features

### Contact Form

- **Responsive design** with your dark theme
- **Real-time validation** and error handling
- **Loading states** and success/error messages
- **Accessibility** with proper labels and focus management

### Email System

- **Beautiful HTML templates** matching your theme
- **Auto-reply** to form submissions
- **Instant notifications** to your email
- **Mobile-responsive** email design

### Security

- **Rate limiting** (5 requests/15 min per IP)
- **Input sanitization** and validation
- **CORS protection**
- **Security headers** with Helmet.js

## 🎨 Customization

### Styling

- All styles use your existing Tailwind classes
- Colors match your blue/purple gradient theme
- Animations consistent with Framer Motion usage

### Content

- Update contact info in `ContactPage.tsx`
- Modify email templates in `backend/server.js`
- Customize form fields as needed

## 🚨 Troubleshooting

### Email not working?

- Verify Gmail 2FA is enabled
- Use App Password, not regular password
- Check spam folder

### Form not submitting?

- Ensure backend is running on port 3001
- Check browser console for errors
- Verify CORS settings

### Telegram not working?

- Confirm bot token is correct
- Send `/start` to your bot first
- Verify chat ID format

## 📡 API Endpoints

- **POST** `/api/contact` - Submit contact form
- **GET** `/api/health` - Server health check

## 🚀 Deployment

### Backend Options:

- **Vercel** (recommended): `vercel --prod`
- **Heroku**: `git push heroku main`
- **Railway**: Connect GitHub repo
- **Render**: Connect GitHub repo

### Environment Variables:

Set these in your hosting platform:

- `EMAIL_USER`
- `EMAIL_APP_PASSWORD`
- `TELEGRAM_BOT_TOKEN` (optional)
- `TELEGRAM_CHAT_ID` (optional)

---

Your contact form is ready! 🎉 Test it out and start receiving messages from potential clients and collaborators.
