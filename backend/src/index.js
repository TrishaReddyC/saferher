import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import twilio from "twilio";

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

const formatWhatsappNumber = (value) => {
  if (!value) return null;
  return value.startsWith("whatsapp:") ? value : `whatsapp:${value}`;
};

const hasTwilioConfig =
  process.env.TWILIO_ACCOUNT_SID &&
  process.env.TWILIO_AUTH_TOKEN &&
  process.env.TWILIO_WHATSAPP_NUMBER;

const twilioClient = hasTwilioConfig
  ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  : null;

const twilioFromNumber = formatWhatsappNumber(
  process.env.TWILIO_WHATSAPP_NUMBER,
);

if (!hasTwilioConfig) {
  console.warn(
    "Twilio credentials are not fully configured. SOS WhatsApp alerts are disabled.",
  );
}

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

app.post("/api/sos", async (req, res) => {
  const { contacts, locationLink } = req.body || {};

  if (!Array.isArray(contacts) || contacts.length === 0) {
    return res.status(400).json({ error: "contacts array is required" });
  }

  if (!locationLink) {
    return res.status(400).json({ error: "locationLink is required" });
  }

  if (!twilioClient || !twilioFromNumber) {
    return res
      .status(500)
      .json({ error: "SOS messaging is not configured on the server" });
  }

  const alertMessage = `🚨 EMERGENCY ALERT 🚨\nI need help. My live location:\n${locationLink}`;
  try {
    const sendPromises = contacts.map((contact) => {
      const destination = formatWhatsappNumber(contact.phone);
      if (!destination) {
        return Promise.reject(new Error("Invalid phone number"));
      }

      return twilioClient.messages.create({
        from: twilioFromNumber,
        to: destination,
        body: alertMessage,
      });
    });

    const settled = await Promise.allSettled(sendPromises);

    const failures = settled
      .map((result, index) =>
        result.status === "rejected"
          ? {
              phone: contacts[index]?.phone,
              error: result.reason?.message || "Unknown Twilio error",
            }
          : null,
      )
      .filter(Boolean);

    const sentCount = contacts.length - failures.length;

    if (sentCount === 0) {
      return res.status(500).json({
        error: "Failed to send SOS to any contact",
        failures,
      });
    }

    return res.json({
      message: "SOS alerts dispatched",
      sent: sentCount,
      failures,
    });
  } catch (error) {
    console.error("Failed to send SOS via Twilio:", error);
    return res.status(500).json({ error: "Failed to send SOS alert" });
  }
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
