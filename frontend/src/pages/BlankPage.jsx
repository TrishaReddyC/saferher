import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import {
  MapPin,
  Shield,
  Bell,
  Plus,
  User,
  RadioTower,
  Wifi,
  Crosshair,
} from "lucide-react";
import {
  getEmergencyContacts,
  getCurrentUser,
  updateUserProfile,
} from "@/services/mockApi.js";
import VoiceActivation from "@/components/VoiceActivation.jsx";

export default function BlankPage() {
  const { user } = useUser();
  const location = useLocation();
  const [contacts, setContacts] = useState([]);
  const [phrase, setPhrase] = useState("Save Me");
  const [phraseInput, setPhraseInput] = useState("Save Me");
  const [editingPhrase, setEditingPhrase] = useState(false);
  const [savingPhrase, setSavingPhrase] = useState(false);
  const [tracking, setTracking] = useState(false);
  const [trackingError, setTrackingError] = useState("");
  const [position, setPosition] = useState(null);
  const [watchId, setWatchId] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const whatsappFallbackRef = useRef(null);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  const effectiveUserId = user?.id || getCurrentUser()?.id || "demo_1"; // fallback for demo/local use

  useEffect(() => {
    const savedContacts = getEmergencyContacts(effectiveUserId) || [];
    setContacts(savedContacts);

    const current = getCurrentUser();
    if (current?.sosPhrase) {
      setPhrase(current.sosPhrase);
      setPhraseInput(current.sosPhrase);
    }
  }, [effectiveUserId]);

  const savePhrase = async () => {
    if (!phraseInput.trim()) return;
    setSavingPhrase(true);
    const updated = await updateUserProfile(effectiveUserId, {
      sosPhrase: phraseInput.trim(),
    });
    if (updated?.sosPhrase) {
      setPhrase(updated.sosPhrase);
      setPhraseInput(updated.sosPhrase);
    }
    setSavingPhrase(false);
    setEditingPhrase(false);
  };

  const stopTracking = () => {
    if (watchId && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchId);
    }
    setWatchId(null);
    setTracking(false);
  };

  const startTracking = () => {
    setTrackingError("");
    if (!navigator.geolocation) {
      setTrackingError("Geolocation not supported");
      return;
    }

    const id = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        setPosition({
          lat: latitude,
          lng: longitude,
          accuracy,
          updatedAt: new Date(),
        });
        setTracking(true);
      },
      (err) => {
        setTracking(false);
        setTrackingError(err.message || "Tracking error");
      },
      { enableHighAccuracy: true, maximumAge: 2000, timeout: 10000 },
    );

    setWatchId(id);
  };

  // Cleanup watcher on unmount
  useEffect(
    () => () => {
      if (watchId && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchId);
      }
      if (whatsappFallbackRef.current) {
        clearTimeout(whatsappFallbackRef.current);
      }
    },
    [watchId],
  );

  const clearWhatsappFallback = () => {
    if (whatsappFallbackRef.current) {
      clearTimeout(whatsappFallbackRef.current);
      whatsappFallbackRef.current = null;
    }
  };

  const fetchLocation = () =>
    new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation not supported"));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          resolve({
            lat: latitude,
            lng: longitude,
            label: `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
          });
        },
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 10000 },
      );
    });

  const handleSOS = async () => {
    setStatus("");
    setError("");

    const emailContacts = (contacts || []).filter((c) => c.email);
    const primaryContact = (contacts || []).find((c) => c.phone);

    if (!primaryContact) {
      setError("Add at least one guardian with a valid phone number first.");
      return;
    }

    setIsSending(true);
    let visibilityHandler = null;

    try {
      const loc = await fetchLocation();
      const mapUrl = `https://www.google.com/maps?q=${loc.lat},${loc.lng}`;
      const whatsappMessage = `🚨 EMERGENCY ALERT 🚨\nI need help immediately.\nMy location: ${mapUrl}`;
      let emailResultMessage = "";

      if (emailContacts.length) {
        try {
          const subject = `SOS Alert: ${phrase || "Emergency"}`;
          const text = `SOS triggered. Phrase: ${phrase || ""}\nLocation: ${mapUrl}`;
          const html = `
            <p>SOS triggered.</p>
            <p><strong>Phrase:</strong> ${phrase || ""}</p>
            <p><strong>Location:</strong> <a href="${mapUrl}">${mapUrl}</a></p>
          `;

          const resp = await fetch(`${API_BASE}/api/sos-email`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              emails: emailContacts.map((c) => c.email),
              subject,
              text,
              html,
            }),
          });

          if (!resp.ok) {
            const errText = await resp.text();
            throw new Error(errText || "Email send failed");
          }

          emailResultMessage = "Email alerts sent to guardians.";
        } catch (emailErr) {
          emailResultMessage = `Email failed: ${emailErr.message}`;
        }
      }

      const primaryNumber = String(primaryContact.phone).replace(/[^0-9]/g, "");
      if (!primaryNumber) {
        throw new Error("Primary guardian phone number is invalid.");
      }

      const encodedMessage = encodeURIComponent(whatsappMessage);
      const deepLink = `whatsapp://send?phone=${primaryNumber}&text=${encodedMessage}`;
      const webLink = `https://wa.me/${primaryNumber}?text=${encodedMessage}`;

      setStatus([
        emailResultMessage,
        "Opening WhatsApp chat with your guardian...",
      ]
        .filter(Boolean)
        .join(" "));

      clearWhatsappFallback();
      visibilityHandler = () => {
        if (document.hidden) {
          clearWhatsappFallback();
          document.removeEventListener("visibilitychange", visibilityHandler);
        }
      };
      document.addEventListener("visibilitychange", visibilityHandler);

      whatsappFallbackRef.current = setTimeout(() => {
        document.removeEventListener("visibilitychange", visibilityHandler);
        whatsappFallbackRef.current = null;
        window.location.href = webLink;
      }, 1700);

      window.location.href = deepLink;
    } catch (err) {
      clearWhatsappFallback();
      if (visibilityHandler) {
        document.removeEventListener("visibilitychange", visibilityHandler);
      }
      if (typeof err?.code === "number") {
        if (err.code === 1) {
          setError("Location permission denied. Please enable access and retry.");
        } else if (err.code === 2) {
          setError("Location unavailable. Move to an open area and try again.");
        } else if (err.code === 3) {
          setError("Location request timed out. Please try again.");
        } else {
          setError(err?.message || "Could not get location");
        }
      } else {
        setError(err?.message || "Could not get location");
      }
    } finally {
      if (visibilityHandler) {
        document.removeEventListener("visibilitychange", visibilityHandler);
      }
      clearWhatsappFallback();
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#ffeef3] text-gray-800">
      {/* Top bar */}
      <header className="border-b border-pink-200/70 bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <Link
              to="/"
              className="text-2xl font-semibold text-[#d7135b] hover:text-[#b70f4d]"
            >
              SafeHer
            </Link>
            <nav className="flex items-center gap-6 text-sm font-semibold text-gray-700">
              {[
                { to: "/blank", label: "Home" },
                { to: "/profile", label: "Profile" },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.to.startsWith("#") ? "/blank" : item.to}
                  className={`pb-2 transition-colors ${
                    location.pathname === item.to
                      ? "border-b-2 border-[#d7135b] text-[#d7135b]"
                      : "hover:text-[#d7135b]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {/* Status bar */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow text-sm text-gray-700">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
            Listening for distress signals
          </div>
        </div>

        {/* Top row */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Voice Activation */}
          <div className="bg-white rounded-2xl shadow p-5 space-y-4">
            <VoiceActivation keyword={phrase} onSOS={handleSOS} />
            <div className="rounded-xl border border-pink-200 bg-[#fff0f5] text-center py-6">
              <p className="text-xs text-gray-500">Your Phrase</p>
              {editingPhrase ? (
                <input
                  value={phraseInput}
                  onChange={(e) => setPhraseInput(e.target.value)}
                  className="mt-2 w-11/12 mx-auto px-3 py-2 border border-pink-200 rounded-lg text-center text-lg font-semibold text-gray-800"
                />
              ) : (
                <p className="text-xl font-semibold text-gray-800">
                  “{phrase}”
                </p>
              )}
            </div>
            <div className="flex gap-2">
              {editingPhrase ? (
                <>
                  <button
                    onClick={() => setEditingPhrase(false)}
                    className="w-1/2 py-3 rounded-full border border-pink-200 text-[#c2185b] font-semibold shadow-sm"
                    disabled={savingPhrase}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={savePhrase}
                    disabled={savingPhrase || !phraseInput.trim()}
                    className="w-1/2 py-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 text-white font-semibold shadow disabled:opacity-60"
                  >
                    {savingPhrase ? "Saving..." : "Save"}
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setEditingPhrase(true)}
                  className="w-full py-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 text-white font-semibold shadow"
                >
                  Modify Phrase
                </button>
              )}
            </div>
          </div>

          {/* SOS Button */}
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center justify-center text-center">
            <button
              onClick={handleSOS}
              disabled={isSending}
              className="w-48 h-48 rounded-full bg-gradient-to-b from-pink-500 to-rose-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg mb-5 transition-transform active:scale-95 disabled:opacity-70"
            >
              <div className="text-center leading-tight space-y-1">
                <Wifi className="w-7 h-7 mx-auto" />
                <div className="text-xl font-semibold tracking-wide">SOS</div>
                <div className="text-xs font-medium uppercase">
                  {isSending ? "Sending..." : "Hold to trigger"}
                </div>
              </div>
            </button>
            <p className="text-sm text-gray-700 max-w-xs">
              Triggering the SOS will immediately notify all guardians and share
              your{" "}
              <span className="font-semibold text-pink-600">
                real-time GPS location.
              </span>
            </p>
            {status && (
              <div className="mt-3 text-xs font-semibold text-green-700">
                {status}
              </div>
            )}
            {error && (
              <div className="mt-3 text-xs font-semibold text-red-600">
                {error}
              </div>
            )}
          </div>

          {/* Live Tracking */}
          <div className="bg-white rounded-2xl shadow p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <MapPin className="w-4 h-4 text-pink-600" />
                Live Tracking
              </div>
              <span className="text-[10px] font-bold text-pink-600 border border-pink-200 rounded-full px-2 py-0.5">
                HIGH PRECISION
              </span>
            </div>
            <div className="rounded-2xl bg-gradient-to-b from-pink-50 via-white to-pink-100 border border-pink-200 h-56 px-4 py-3 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-semibold text-gray-800">
                    {tracking ? "Tracking live" : "Idle"}
                  </span>
                </div>
                {position?.updatedAt && (
                  <span className="text-[11px] text-gray-500">
                    Updated {position.updatedAt.toLocaleTimeString()}
                  </span>
                )}
              </div>

              <div className="flex-1 rounded-xl border border-pink-200 bg-white/80 flex items-center justify-center">
                {position ? (
                  <div className="text-center space-y-1 text-sm text-gray-700">
                    <div className="font-semibold text-gray-800">
                      {position.lat.toFixed(5)}, {position.lng.toFixed(5)}
                    </div>
                    <div className="text-[11px] text-gray-500">
                      ±{Math.round(position.accuracy)} m accuracy
                    </div>
                    <a
                      className="text-xs font-semibold text-pink-600 hover:underline"
                      href={`https://maps.google.com/?q=${position.lat},${position.lng}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open in Maps
                    </a>
                  </div>
                ) : (
                  <div className="text-xs text-gray-500 text-center px-6">
                    Start tracking to stream your live location. We request
                    high-accuracy GPS and keep updating while this page stays
                    open.
                  </div>
                )}
              </div>

              {trackingError && (
                <div className="text-[11px] text-red-600 font-semibold">
                  {trackingError}
                </div>
              )}

              <div className="flex gap-2 text-sm">
                <button
                  onClick={tracking ? stopTracking : startTracking}
                  className={`flex-1 py-3 rounded-full font-semibold shadow transition-colors flex items-center justify-center gap-2 ${
                    tracking
                      ? "bg-gray-900 text-white"
                      : "bg-gradient-to-r from-pink-400 to-rose-500 text-white"
                  }`}
                >
                  <Crosshair className="w-4 h-4" />
                  {tracking ? "Stop Tracking" : "Start Tracking"}
                </button>
                <button
                  onClick={() =>
                    position &&
                    window.open(
                      `https://maps.google.com/?q=${position.lat},${position.lng}`,
                      "_blank",
                    )
                  }
                  disabled={!position}
                  className="px-4 py-3 rounded-full border border-pink-200 text-pink-700 font-semibold shadow-sm disabled:opacity-60"
                >
                  Expand Map
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Emergency Guardians */}
          <div className="bg-white rounded-2xl shadow p-5 space-y-4 md:col-span-2">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold flex items-center gap-2">
                Emergency Guardians
                <span className="text-xs bg-pink-100 text-[#c2185b] px-2 py-0.5 rounded-full">
                  {contacts.length}
                </span>
              </div>
              <Link
                to="/profile"
                className="flex items-center gap-2 px-3 py-2 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 text-white text-sm font-semibold shadow"
              >
                <Plus className="w-4 h-4" />
                Manage
              </Link>
            </div>
            {contacts.length === 0 ? (
              <div className="text-center py-6 bg-[#fff7fb] border border-pink-100 rounded-2xl text-sm text-gray-600">
                No guardians added. Manage contacts in Profile.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {contacts.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-pink-100 bg-[#fff4f7] p-3 flex items-center gap-3 shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                      <User className="w-6 h-6 text-gray-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">
                        {c.name || "Contact"}
                      </p>
                      {c.phone && (
                        <p className="text-[11px] text-gray-600 truncate">
                          {c.phone}
                        </p>
                      )}
                      <span className="text-[10px] font-bold text-green-700 bg-green-100 rounded-full px-2 py-0.5">
                        ACTIVE
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pills */}
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#f8cedd] text-[#8c1c3f] px-5 py-4 shadow flex items-center gap-3 font-semibold">
              <RadioTower className="w-5 h-5" />
              Security Audit
            </div>
            <div className="rounded-2xl bg-[#e6d9ff] text-[#5a2ca0] px-5 py-4 shadow flex items-center gap-3 font-semibold">
              <Bell className="w-5 h-5" />
              Recent Alerts
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-pink-200/70 bg-white/70 backdrop-blur-sm mt-10">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center md:items-end md:justify-between gap-4 text-xs text-gray-600">
          <div>
            <p className="font-semibold text-gray-800">SafeHer</p>
            <p className="text-[11px]">
              © 2024 SafeHer. Empowering with Confidence. Designed for the
              safety and empowerment of women everywhere.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button className="hover:text-pink-600">Emergency Protocols</button>
            <button className="hover:text-pink-600">Privacy Policy</button>
            <button className="hover:text-pink-600">Terms of Service</button>
            <button className="hover:text-pink-600">Help Center</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
