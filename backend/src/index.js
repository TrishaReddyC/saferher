import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mailer setup (configure via environment)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth:
    process.env.SMTP_USER && process.env.SMTP_PASS
      ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        }
      : undefined,
});

transporter.verify().catch((err) => {
  console.error("SMTP verification failed:", err.message);
});

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Safer Her API" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Example API route
app.get("/api/users", (req, res) => {
  res.json({ users: [] });
});

// SOS email route
app.post("/api/sos-email", async (req, res) => {
  const { emails, subject, text, html } = req.body || {};

  if (!Array.isArray(emails) || emails.length === 0) {
    return res.status(400).json({ error: "emails array is required" });
  }

  if (!subject || !text) {
    return res
      .status(400)
      .json({ error: "subject and text are required fields" });
  }

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: emails,
      subject,
      text,
      html,
    });

    res.json({ sent: true, recipients: emails.length });
  } catch (err) {
    console.error("Failed to send SOS email:", err);
    res.status(500).json({ error: "Failed to send SOS email" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
