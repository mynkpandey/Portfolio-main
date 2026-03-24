// Serverless function for handling contact form submissions

// Main handler function
export default async function handler(req, res) {
  // Log the incoming request method for debugging
  console.log("Incoming request method:", req.method);
  console.log("Request headers:", req.headers);
  console.log("Request URL:", req.url);

  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Handle preflight OPTIONS request
  if (req.method === "OPTIONS") {
    console.log("Handling OPTIONS preflight request");
    return res.status(200).end();
  }

  // Only allow POST requests
  if (req.method !== "POST") {
    console.log(`Method ${req.method} not allowed. Expected POST.`);
    return res.status(405).json({
      success: false,
      error: `Method ${req.method} not allowed. Expected POST.`,
    });
  }

  try {
    console.log("Contact form submission received");
    console.log("Environment check:", {
      hasEmailUser: !!process.env.EMAIL_USER,
      hasEmailPassword: !!process.env.EMAIL_APP_PASSWORD,
      hasTelegramToken: !!process.env.TELEGRAM_BOT_TOKEN,
      hasTelegramChatId: !!process.env.TELEGRAM_CHAT_ID,
    });

    const { fullName, email, message } = req.body;
    console.log("Form data:", {
      fullName,
      email,
      messageLength: message?.length,
    });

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

    // Import nodemailer here to avoid initialization issues
    const nodemailer = await import("nodemailer");

    const transporter = nodemailer.default.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD,
      },
    });
    console.log("Creating email transporter...");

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
              In the meantime, feel free to check out my latest projects on my portfolio.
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
              <a href="https://linkedin.com/in/parvaggarwal02" style="color: #667eea; text-decoration: none; margin: 0 10px;">💼 LinkedIn</a>
            </div>
          </div>
        </div>
      `,
    };

    console.log("Sending notification email...");
    await transporter.sendMail(notificationEmailOptions);
    console.log("Notification email sent successfully");

    console.log("Sending auto-reply email...");
    await transporter.sendMail(autoReplyOptions);
    console.log("Auto-reply email sent successfully");

    // Send to Telegram (optional)
    try {
      if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
        const axios = await import("axios");
        const telegramMessage = `
🚀 New Contact Form Submission

👤 Name: ${fullName}
📧 Email: ${email}
💬 Message:
${message}

📅 Time: ${new Date().toLocaleString()}
        `;

        await axios.default.post(
          `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            chat_id: process.env.TELEGRAM_CHAT_ID,
            text: telegramMessage,
            parse_mode: "HTML",
          }
        );
        console.log("Message sent to Telegram successfully");
      }
    } catch (telegramError) {
      console.log("Telegram notification failed:", telegramError.message);
    }

    console.log("Contact form submission completed successfully");
    res.status(200).json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    console.error("Error in contact endpoint:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
    });
    res.status(500).json({
      success: false,
      error: "Failed to send message. Please try again later.",
    });
  }
}
