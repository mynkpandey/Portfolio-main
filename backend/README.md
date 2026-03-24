# Portfolio Backend API

Backend server for handling contact form submissions with email and Telegram notifications.

## Features

- ✅ Contact form handling
- 📧 Email notifications with Nodemailer
- 🤖 Telegram integration for instant notifications
- 🛡️ Rate limiting and security headers
- ✨ Beautiful HTML email templates
- 🔄 Auto-reply to form submissions

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

1. Copy the example environment file:

```bash
cp .env.example .env
```

2. Configure your environment variables in `.env`:

#### Email Setup (Gmail)

1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Navigate to Security > 2-Step Verification
3. Generate an App Password for "Mail"
4. Use your Gmail address and the app password in `.env`:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_APP_PASSWORD=your-16-digit-app-password
```

#### Telegram Setup (Optional)

1. Create a bot via [@BotFather](https://t.me/BotFather) on Telegram
2. Get your chat ID by messaging [@userinfobot](https://t.me/userinfobot)
3. Add to `.env`:

```env
TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz
TELEGRAM_CHAT_ID=123456789
```

### 3. Start the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will run on `http://localhost:3001`

### 4. Frontend Integration

Update your frontend to use the correct API endpoint. If running locally, the contact form should POST to:

```
http://localhost:3001/api/contact
```

## API Endpoints

### POST /api/contact

Submit a contact form message.

**Request Body:**

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to discuss a project..."
}
```

**Response:**

```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

### GET /api/health

Health check endpoint.

**Response:**

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-01-18T12:00:00.000Z"
}
```

## Security Features

- Rate limiting: 5 requests per 15 minutes per IP
- CORS enabled for frontend integration
- Helmet.js for security headers
- Input validation and sanitization

## Deployment

### Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the backend directory
3. Set environment variables in Vercel dashboard

### Other Platforms

- Heroku
- Railway
- Render
- DigitalOcean App Platform

## Email Templates

The backend includes beautiful HTML email templates for:

- **Notification emails** (to you when someone contacts you)
- **Auto-reply emails** (confirmation to the sender)

Both templates are mobile-responsive and match your dark theme!

## Troubleshooting

### Email Issues

- Ensure 2-factor authentication is enabled on Gmail
- Use App Password, not your regular Gmail password
- Check spam folder for test emails

### Telegram Issues

- Verify bot token is correct
- Ensure bot is active (send `/start` to your bot)
- Check chat ID format (should be a number)

### CORS Issues

- Update CORS configuration in `server.js` if frontend is on different domain
- For production, specify exact frontend URL instead of allowing all origins

## Support

If you encounter any issues, check the console logs for detailed error messages.
