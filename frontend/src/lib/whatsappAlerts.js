const sanitizePhoneNumber = (phone) => {
  if (!phone) return "";
  return phone.replace(/[^\d]/g, "");
};

export const buildAlertMessage = (locationLink) =>
  `🚨 EMERGENCY ALERT 🚨\nI need help immediately.\nMy location: ${locationLink}`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const sendWhatsAppAlertsSequentially = async (
  contacts,
  message,
  delayMs = 1800,
) => {
  if (!Array.isArray(contacts) || contacts.length === 0) return;

  for (const contact of contacts) {
    if (!contact?.phone) continue;
    const formatted = sanitizePhoneNumber(contact.phone);
    if (!formatted) continue;

    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${formatted}?text=${encodedMessage}`;
    console.log(`[SOS] Opening WhatsApp chat for ${formatted}`);
    window.open(url, "_blank", "noopener,noreferrer");
    if (delayMs > 0) {
      // eslint-disable-next-line no-await-in-loop
      await sleep(delayMs);
    }
  }
};

export default {
  buildAlertMessage,
  sendWhatsAppAlertsSequentially,
};
