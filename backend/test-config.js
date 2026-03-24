// Simple test script to check backend functionality
const nodemailer = require("nodemailer");
require("dotenv").config();

console.log("Testing backend configuration...");
console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_APP_PASSWORD exists:", !!process.env.EMAIL_APP_PASSWORD);
console.log("TELEGRAM_BOT_TOKEN exists:", !!process.env.TELEGRAM_BOT_TOKEN);
console.log("TELEGRAM_CHAT_ID:", process.env.TELEGRAM_CHAT_ID);

// Test email transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD,
    },
  });
};

async function testEmailConnection() {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    console.log("✅ Email configuration is valid");
  } catch (error) {
    console.log("❌ Email configuration error:", error.message);
  }
}

testEmailConnection();
