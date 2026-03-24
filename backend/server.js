const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const axios = require("axios");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: {
    error: "Too many requests from this IP, please try again later.",
  },
});

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:3002",
    ],
    credentials: true,
  })
);
app.use(express.json());
app.use("/api/contact", limiter);

// Email transporter configuration
const createTransporter = () => {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD,
    },
  });
};

// Send message to Telegram
const sendToTelegram = async (message) => {
  try {
    const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;
    const telegramChatId = process.env.TELEGRAM_CHAT_ID;

    if (!telegramBotToken || !telegramChatId) {
      console.log("Telegram credentials not configured");
      return;
    }

    const telegramMessage = `
🚀 New Contact Form Submission

👤 Name: ${message.fullName}
📧 Email: ${message.email}
💬 Message:
${message.message}

📅 Time: ${new Date().toLocaleString()}
    `;

    await axios.post(
      `https://api.telegram.org/bot${telegramBotToken}/sendMessage`,
      {
        chat_id: telegramChatId,
        text: telegramMessage,
        parse_mode: "HTML",
      }
    );

    console.log("Message sent to Telegram successfully");
  } catch (error) {
    console.error("Error sending to Telegram:", error.message);
  }
};

// Contact form endpoint
app.post("/api/contact", async (req, res) => {
  try {
    const { fullName, email, message } = req.body;

    // Validation
    if (!fullName || !email || !message) {
      return res.status(400).json({
        success: false,
        error: "Please fill in all required fields",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: "Please provide a valid email address",
      });
    }

    const transporter = createTransporter();

    // Email to yourself (notification)
    const notificationEmailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Contact Form Submission from ${fullName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #1a1a1a; color: #ffffff;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: white; margin: 0; font-size: 28px;">New Contact Form Submission</h1>
          </div>

          <div style="background-color: #2d2d2d; padding: 25px; border-radius: 10px; border-left: 4px solid #667eea;">
            <h2 style="color: #667eea; margin-top: 0;">Contact Details</h2>
            <p style="margin: 10px 0;"><strong style="color: #667eea;">Name:</strong> ${fullName}</p>
            <p style="margin: 10px 0;"><strong style="color: #667eea;">Email:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong style="color: #667eea;">Submitted:</strong> ${new Date().toLocaleString()}</p>
          </div>

          <div style="background-color: #2d2d2d; padding: 25px; border-radius: 10px; margin-top: 20px;">
            <h3 style="color: #667eea; margin-top: 0;">Message</h3>
            <div style="background-color: #1a1a1a; padding: 15px; border-radius: 5px; border-left: 3px solid #667eea;">
              <p style="margin: 0; line-height: 1.6;">${message}</p>
            </div>
          </div>

          <div style="text-align: center; margin-top: 30px; padding: 20px; background-color: #2d2d2d; border-radius: 10px;">
            <p style="margin: 0; color: #999;">This message was sent from your portfolio contact form</p>
            <p style="margin: 5px 0 0 0; color: #667eea; font-size: 14px;">parvaggarwal.dev</p>
          </div>
        </div>
      `,
    };

    // Auto-reply email to sender
    const autoReplyOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Thank you for your message! - Parv Aggarwal",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #1a1a1a; color: #ffffff;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Thank You, ${fullName}!</h1>
          </div>

          <div style="background-color: #2d2d2d; padding: 25px; border-radius: 10px;">
            <p style="margin: 0 0 20px 0; font-size: 16px; line-height: 1.6;">
              Hi ${fullName},
            </p>
            <p style="margin: 0 0 20px 0; line-height: 1.6;">
              Thank you for reaching out! I've received your message and I'm excited to connect with you.
            </p>
            <p style="margin: 0 0 20px 0; line-height: 1.6;">
              I typically respond within 24 hours, so you can expect to hear back from me soon.
              In the meantime, feel free to check out my latest projects on my portfolio or connect with me on social media.
            </p>

            <div style="background-color: #1a1a1a; padding: 20px; border-radius: 5px; border-left: 3px solid #667eea; margin: 20px 0;">
              <h3 style="color: #667eea; margin: 0 0 10px 0; font-size: 16px;">Your Message:</h3>
              <p style="margin: 0; line-height: 1.6; font-style: italic;">"${message}"</p>
            </div>

            <p style="margin: 20px 0 0 0; line-height: 1.6;">
              Looking forward to our conversation!
            </p>
            <p style="margin: 10px 0 0 0; line-height: 1.6;">
              Best regards,<br>
              <strong style="color: #667eea;">Parv Aggarwal</strong><br>
              Full Stack Developer
            </p>
          </div>

          <div style="text-align: center; margin-top: 30px; padding: 20px; background-color: #2d2d2d; border-radius: 10px;">
            <p style="margin: 0 0 10px 0; color: #999;">Connect with me:</p>
            <div style="margin: 10px 0;">
              <a href="mailto:parvaggarwal130@gmail.com" style="color: #667eea; text-decoration: none; margin: 0 10px;">📧 Email</a>
              <a href="https://github.com/Parvaggarwal01" style="color: #667eea; text-decoration: none; margin: 0 10px;">🐙 GitHub</a>
              <a href="https://linkedin.com/in/parvaggarwal01" style="color: #667eea; text-decoration: none; margin: 0 10px;">💼 LinkedIn</a>
            </div>
          </div>
        </div>
      `,
    };

    // Send emails
    await transporter.sendMail(notificationEmailOptions);
    await transporter.sendMail(autoReplyOptions);

    // Send to Telegram
    await sendToTelegram({ fullName, email, message });

    res.status(200).json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    console.error("Error in contact endpoint:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      formData: req.body,
    });
    res.status(500).json({
      success: false,
      error: "Failed to send message. Please try again later.",
    });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📧 Contact endpoint: http://localhost:${PORT}/api/contact`);
  console.log(`📧 Email configured for: ${process.env.EMAIL_USER}`);
  console.log(`🤖 Telegram configured: ${!!process.env.TELEGRAM_BOT_TOKEN}`);
  console.log("=".repeat(50));
});

module.exports = app;
