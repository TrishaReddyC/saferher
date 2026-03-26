import { useEffect, useRef, useState } from "react";
import { Mic } from "lucide-react";
import { loadEmergencyContacts } from "@/lib/emergencyContactsStorage.js";
import {
  getCurrentUser,
  getEmergencyContacts as getUserEmergencyContacts,
} from "@/services/mockApi.js";

const getRecognitionCtor = () =>
  typeof window !== "undefined"
    ? window.SpeechRecognition || window.webkitSpeechRecognition || null
    : null;

const normalizeText = (value = "") => value.trim().toLowerCase();

const buildLocationLink = (latitude, longitude) =>
  `https://www.google.com/maps?q=${latitude},${longitude}`;

const getTimestampLabel = () => new Date().toLocaleString();

const fetchLocationLink = () =>
  new Promise((resolve, reject) => {
    if (!navigator?.geolocation) {
      reject(new Error("Geolocation is not supported by this browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const { latitude, longitude } = coords;
        resolve(buildLocationLink(latitude, longitude));
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          reject(new Error("Location permission denied."));
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          reject(new Error("Location unavailable. Try again."));
        } else if (error.code === error.TIMEOUT) {
          reject(new Error("Location request timed out."));
        } else {
          reject(new Error("Unable to fetch location."));
        }
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  });

export default function VoiceActivation({ keyword = "Save Me", onSOS }) {
  const [status, setStatus] = useState("Initializing microphone…");
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState("");
  const recognitionRef = useRef(null);
  const triggeredRef = useRef(false);
  const whatsappFallbackRef = useRef(null);
  const visibilityHandlerRef = useRef(null);

  useEffect(() => {
    triggeredRef.current = false;
  }, [keyword]);

  useEffect(() => {
    const RecognitionCtor = getRecognitionCtor();
    if (!RecognitionCtor) {
      setStatus("Speech recognition not supported");
      setError("This browser does not support the Web Speech API.");
      return undefined;
    }

    const recognition = new RecognitionCtor();
    recognitionRef.current = recognition;
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setStatus("Listening…");
      setError("");
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      if (event.error === "not-allowed") {
        setError("Microphone permission denied. Enable mic access to continue.");
        setStatus("Microphone blocked");
      } else {
        setError(`Microphone error: ${event.error}`);
        setStatus("Attempting to recover…");
      }
    };

    recognition.onend = () => {
      if (!triggeredRef.current) {
        try {
          recognition.start();
          setStatus("Restarting listener…");
        } catch (err) {
          console.error("Failed to restart recognition", err);
        }
      }
    };

    recognition.onresult = (event) => {
      const text = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(" ")
        .trim();

      setTranscript(text);

      if (!triggeredRef.current && matchesKeyword(text, keyword)) {
        console.log("SOS keyword detected in transcript", text);
        triggeredRef.current = true;
        triggerSOS();
      }
    };

    try {
      recognition.start();
    } catch (startError) {
      console.error("Failed to start recognition", startError);
      setError("Unable to access microphone. Check browser permissions.");
      setStatus("Microphone unavailable");
    }

    return () => {
      recognition.onend = null;
      recognition.stop();
      clearWhatsappFlow();
    };
  }, [keyword]);

  const matchesKeyword = (text = "", phrase = "") => {
    if (!text || !phrase) return false;
    return normalizeText(text).includes(normalizeText(phrase));
  };

  const normalizePhone = (value = "") => value.replace(/[^0-9]/g, "");

  const clearWhatsappFlow = () => {
    if (whatsappFallbackRef.current) {
      clearTimeout(whatsappFallbackRef.current);
      whatsappFallbackRef.current = null;
    }
    if (visibilityHandlerRef.current) {
      document.removeEventListener("visibilitychange", visibilityHandlerRef.current);
      visibilityHandlerRef.current = null;
    }
  };

  const setupWhatsappRedirect = (phoneNumber, message) => {
    const encoded = encodeURIComponent(message);
    const deepLink = `whatsapp://send?phone=${phoneNumber}&text=${encoded}`;
    const webLink = `https://wa.me/${phoneNumber}?text=${encoded}`;

    const handler = () => {
      if (document.hidden) {
        clearWhatsappFlow();
      }
    };
    visibilityHandlerRef.current = handler;
    document.addEventListener("visibilitychange", handler);

    whatsappFallbackRef.current = setTimeout(() => {
      clearWhatsappFlow();
      window.location.href = webLink;
    }, 1700);

    window.location.href = deepLink;
  };

  const resolvePrimaryGuardian = () => {
    const candidates = [];

    try {
      const currentUser = getCurrentUser();
      const effectiveUserId = currentUser?.id || "demo_1";
      const userScopedContacts = getUserEmergencyContacts(effectiveUserId) || [];
      if (userScopedContacts.length) {
        candidates.push(...userScopedContacts);
      }
      if (currentUser?.emergencyContacts?.length) {
        candidates.push(...currentUser.emergencyContacts);
      }
    } catch (userError) {
      console.warn("Failed to load user-scoped guardians", userError);
    }

    const legacyContacts = loadEmergencyContacts() || [];
    if (legacyContacts.length) {
      candidates.push(...legacyContacts);
    }

    return candidates.find((contact) => contact?.phone);
  };

  const triggerSOS = async () => {
    setStatus("Emergency keyword detected. Fetching location…");
    setError("");

    try {
      const primaryContact = resolvePrimaryGuardian();

      if (!primaryContact) {
        throw new Error(
          "Add at least one emergency guardian with a valid phone number first.",
        );
      }

      const phoneNumber = normalizePhone(primaryContact.phone);
      if (!phoneNumber) {
        throw new Error("Guardian phone number is invalid.");
      }

      const locationLink = await fetchLocationLink();
      const message =
        "🚨 EMERGENCY ALERT 🚨\nI need help immediately.\n" +
        `My location: ${locationLink}\nDetected at: ${getTimestampLabel()}`;

      setStatus("Opening WhatsApp chat with your guardian…");
      clearWhatsappFlow();
      setupWhatsappRedirect(phoneNumber, message);

      if (typeof onSOS === "function") {
        try {
          await onSOS({ locationLink, message });
        } catch (callbackError) {
          console.error("onSOS callback failed", callbackError);
        }
      }

      setStatus("SOS triggered — check WhatsApp chat");
    } catch (locationError) {
      console.error("Failed to trigger SOS", locationError);
      clearWhatsappFlow();
      setError(locationError.message);
      setStatus("Voice activation ready (retry)");
      triggeredRef.current = false;
      try {
        recognitionRef.current?.start();
      } catch (restartError) {
        console.warn("Restart after failure failed", restartError);
      }
    }
  };

  return (
    <div className="rounded-2xl border border-pink-100 bg-white/90 p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100">
          <Mic className="h-5 w-5 text-pink-600" />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">Voice Activation</p>
          <p className="text-xs text-gray-500">
            Listening for “{keyword || "Save Me"}”
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-gray-200 bg-white/70 p-4 text-sm text-gray-700">
        <p className="font-semibold text-pink-600">{status}</p>
        <p className="mt-2 text-xs text-gray-500">Detected speech:</p>
        <p className="mt-1 line-clamp-3 text-sm text-gray-800">
          {transcript || "Waiting for audio…"}
        </p>
        {error && <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>}
        {triggeredRef.current && !error && (
          <p className="mt-2 text-xs font-semibold text-green-700">
            SOS Triggered — help is on the way
          </p>
        )}
      </div>
    </div>
  );
}
