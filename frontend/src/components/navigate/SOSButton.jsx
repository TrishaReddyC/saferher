import { useEffect, useRef, useState } from "react";
import { Phone, AlertTriangle, X, Loader2, CheckCircle, Share2 } from "lucide-react";
import { loadEmergencyContacts } from "@/lib/emergencyContactsStorage.js";
import { buildAlertMessage } from "@/lib/whatsappAlerts.js";

const requestLocationLink = () =>
  new Promise((resolve, reject) => {
    if (!navigator?.geolocation) {
      reject(new Error("GEO_UNSUPPORTED"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const { latitude, longitude } = coords;
        resolve(`https://www.google.com/maps?q=${latitude},${longitude}`);
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          reject(new Error("GEO_PERMISSION_DENIED"));
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          reject(new Error("GEO_UNAVAILABLE"));
        } else {
          reject(new Error("GEO_TIMEOUT"));
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  });

const alertStyles = {
  success: "bg-green-600",
  error: "bg-red-600",
  info: "bg-yellow-600",
};

export default function SOSButton() {
  const [showAlert, setShowAlert] = useState(false);
  const [alert, setAlert] = useState({ type: "success", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const hideTimerRef = useRef(null);
  const statusTimerRef = useRef(null);
  const fallbackTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
      if (statusTimerRef.current) {
        clearTimeout(statusTimerRef.current);
      }
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  const showBanner = (type, message) => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }
    setAlert({ type, message });
    setShowAlert(true);
    hideTimerRef.current = setTimeout(() => setShowAlert(false), 4000);
  };

  const updateStatus = (message, timeout = 4000) => {
    setStatusMessage(message);
    if (statusTimerRef.current) {
      clearTimeout(statusTimerRef.current);
    }
    if (message) {
      statusTimerRef.current = setTimeout(() => setStatusMessage(""), timeout);
    }
  };

  const clearFallbackTimer = () => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  const sanitizePhoneNumber = (phone) =>
    phone ? phone.replace(/[^0-9]/g, "") : "";

  const handleSOS = async () => {
    if (isSending) {
      console.log("[SOS] Ignoring click while already processing");
      return;
    }

    const savedContacts = loadEmergencyContacts();

    if (!savedContacts.length) {
      showBanner(
        "error",
        "Add at least one emergency contact before sending SOS.",
      );
      return;
    }

    const primaryContact = savedContacts.find((contact) => contact?.phone);
    if (!primaryContact) {
      showBanner(
        "error",
        "Primary emergency contact is missing a valid phone number.",
      );
      return;
    }

    const phoneNumber = sanitizePhoneNumber(primaryContact.phone);
    if (!phoneNumber) {
      showBanner("error", "Unable to format the emergency contact phone number.");
      return;
    }

    setIsSending(true);
    updateStatus("Fetching live location...");
    console.log("[SOS] Fetching geolocation for primary contact", {
      contactName: primaryContact.name,
      phone: primaryContact.phone,
    });

    let visibilityHandler = null;

    try {
      const locationLink = await requestLocationLink();
      console.log("[SOS] Location resolved", locationLink);

      const message = buildAlertMessage(locationLink);
      const encodedMessage = encodeURIComponent(message);
      const deepLink = `whatsapp://send?phone=${phoneNumber}&text=${encodedMessage}`;
      const webLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

      updateStatus("Opening WhatsApp...", 6000);
      console.log("[SOS] Attempting WhatsApp redirect", { deepLink, webLink });

      clearFallbackTimer();
      visibilityHandler = () => {
        if (document.hidden) {
          console.log("[SOS] Page hidden, assuming WhatsApp app opened");
          clearFallbackTimer();
          document.removeEventListener("visibilitychange", visibilityHandler);
        }
      };
      document.addEventListener("visibilitychange", visibilityHandler, {
        once: false,
      });

      fallbackTimerRef.current = setTimeout(() => {
        document.removeEventListener("visibilitychange", visibilityHandler);
        console.log("[SOS] Deep link may have failed; falling back to wa.me");
        window.location.href = webLink;
      }, 1700);

      window.location.href = deepLink;
      showBanner("success", "Redirecting to WhatsApp...");
    } catch (error) {
      clearFallbackTimer();
      if (visibilityHandler) {
        document.removeEventListener("visibilitychange", visibilityHandler);
      }
      console.error("[SOS] Failed to trigger SOS", error);
      let message = error?.message || "Failed to send SOS. Please try again.";
      if (error?.message === "GEO_PERMISSION_DENIED") {
        message = "Location permission denied. Please enable access and retry.";
      } else if (error?.message === "GEO_UNSUPPORTED") {
        message = "Geolocation is not supported in this browser.";
      } else if (error?.message === "GEO_UNAVAILABLE") {
        message = "Location temporarily unavailable. Move to an open area and retry.";
      } else if (error?.message === "GEO_TIMEOUT") {
        message = "Location request timed out. Please try again.";
      }
      updateStatus("");
      showBanner("error", message);
    } finally {
      if (visibilityHandler) {
        document.removeEventListener("visibilitychange", visibilityHandler);
      }
      clearFallbackTimer();
      setIsSending(false);
    }
  };

  const alertColorClass = alertStyles[alert.type] || alertStyles.info;

  return (
    <>
      <button
        onClick={handleSOS}
        disabled={isSending}
        className={`fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-red-500 to-red-600 text-white shadow-lg transition-all duration-300 hover:from-red-600 hover:to-red-700 hover:shadow-xl ${
          isSending ? "cursor-not-allowed opacity-70" : "animate-pulse"
        }`}
      >
        {!isSending && (
          <div className="absolute inset-0 rounded-full bg-red-400 opacity-30" />
        )}
        {isSending ? (
          <Loader2 className="h-6 w-6 animate-spin" />
        ) : (
          <Phone className="relative z-10 h-7 w-7" />
        )}
        {!isSending && (
          <span className="absolute -top-1 -right-1 rounded-full bg-white px-1.5 py-0.5 text-xs font-bold text-red-600 shadow">
            SOS
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={handleSOS}
        disabled={isSending}
        className="fixed bottom-6 right-24 z-40 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#c2185b] shadow-md transition hover:bg-rose-50 focus:outline-none focus:ring"
      >
        <Share2 className="h-4 w-4" />
        Share via WhatsApp
      </button>

      {statusMessage && (
        <div className="fixed bottom-28 right-6 z-40 rounded-xl bg-white/90 px-4 py-3 text-sm font-semibold text-gray-700 shadow-lg backdrop-blur">
          {statusMessage}
        </div>
      )}

      {showAlert && (
        <div
          className={`fixed top-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl px-6 py-3 text-white shadow-lg ${alertColorClass}`}
        >
          {alert.type === "success" ? (
            <CheckCircle className="h-5 w-5" />
          ) : (
            <AlertTriangle className="h-5 w-5" />
          )}
          <span className="font-medium">{alert.message}</span>
          <button
            onClick={() => setShowAlert(false)}
            className="ml-2 rounded-full p-1 hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
