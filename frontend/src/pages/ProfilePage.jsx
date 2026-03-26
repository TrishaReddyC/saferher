import { useEffect, useMemo, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import {
  User,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Settings,
  PhoneCall,
  CheckCircle,
  Plus,
  Pencil,
  Trash2,
  Mic,
} from "lucide-react";
import EmergencyContacts from "@/components/EmergencyContacts.jsx";
import {
  getCurrentUser,
  getEmergencyContacts,
  addEmergencyContact,
  removeEmergencyContact,
  updateEmergencyContact,
  updateUserProfile,
} from "@/services/mockApi.js";

export default function ProfilePage() {
  const { user } = useUser();
  const effectiveUserId = useMemo(
    () => user?.id || getCurrentUser()?.id || "demo_1",
    [user?.id],
  );

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    sosPhrase: "Save Me",
  });
  const [guardians, setGuardians] = useState([]);
  const [editingProfile, setEditingProfile] = useState(false);
  const [newGuardian, setNewGuardian] = useState({
    id: null,
    name: "",
    phone: "",
    email: "",
    status: "Active",
  });
  const [saving, setSaving] = useState(false);

  // Load profile + contacts
  useEffect(() => {
    const current = getCurrentUser();
    if (current) {
      setProfile({
        firstName: current.firstName || "",
        lastName: current.lastName || "",
        phone: current.phone || "",
        email: current.email || "",
        address: current.address || "",
        sosPhrase: current.sosPhrase || "Save Me",
      });
    }
    const contacts = getEmergencyContacts(effectiveUserId) || [];
    setGuardians(contacts);
  }, [effectiveUserId]);

  const fullName = [profile.firstName, profile.lastName]
    .filter(Boolean)
    .join(" ");

  const handleProfileSave = async () => {
    setSaving(true);
    const updated = await updateUserProfile(effectiveUserId, {
      firstName: profile.firstName,
      lastName: profile.lastName,
      phone: profile.phone,
      email: profile.email,
      address: profile.address,
      fullName,
      sosPhrase: profile.sosPhrase || "Save Me",
    });
    if (updated) {
      setProfile({
        firstName: updated.firstName || "",
        lastName: updated.lastName || "",
        phone: updated.phone || "",
        email: updated.email || "",
        address: updated.address || "",
      });
      setEditingProfile(false);
    }
    setSaving(false);
  };

  const resetGuardianForm = () =>
    setNewGuardian({
      id: null,
      name: "",
      phone: "",
      email: "",
      status: "Active",
    });

  const handleGuardianSave = async () => {
    if (!newGuardian.name || !newGuardian.phone) return;
    setSaving(true);
    if (newGuardian.id) {
      const updated = await updateEmergencyContact(
        effectiveUserId,
        newGuardian.id,
        {
          name: newGuardian.name,
          phone: newGuardian.phone,
          email: newGuardian.email,
          status: newGuardian.status,
        },
      );
      if (updated) {
        setGuardians((prev) =>
          prev.map((g) => (g.id === updated.id ? updated : g)),
        );
      }
    } else {
      const created = addEmergencyContact(effectiveUserId, {
        name: newGuardian.name,
        phone: newGuardian.phone,
        email: newGuardian.email,
        relationship: "guardian",
      });
      if (created) {
        setGuardians((prev) => [...prev, created]);
      }
    }
    resetGuardianForm();
    setSaving(false);
  };

  const handleGuardianEdit = (g) => {
    setNewGuardian({
      id: g.id,
      name: g.name,
      phone: g.phone,
      email: g.email || "",
      status: g.status || "Active",
    });
  };

  const handleGuardianRemove = (id) => {
    removeEmergencyContact(effectiveUserId, id);
    setGuardians((prev) => prev.filter((g) => g.id !== id));
    if (newGuardian.id === id) resetGuardianForm();
  };

  return (
    <div className="min-h-screen bg-[#ffeef3] text-gray-800">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 px-4 py-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-white rounded-2xl shadow p-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-rose-500" />
            <div className="text-xl font-semibold">
              Safe<span className="text-[#c2185b]">Her</span>
            </div>
          </div>
          <nav className="space-y-3 text-sm font-semibold text-gray-700">
            <a className="flex items-center gap-3 px-3 py-2 rounded-xl bg-[#f9d7e5] text-[#c2185b] shadow-sm">
              <User className="w-5 h-5" />
              Profile
            </a>
            <a className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white">
              <ShieldCheck className="w-5 h-5" />
              Security
            </a>
            <a className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white">
              <Settings className="w-5 h-5" />
              Settings
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          <div>
            <p className="text-sm text-gray-600">SafeHer</p>
            <h1 className="text-3xl font-bold text-gray-900">
              User Profile & Guardians
            </h1>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Personal Details */}
            <section className="bg-white rounded-2xl shadow p-6 border border-pink-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Personal Details</h2>
                <button
                  onClick={() => setEditingProfile((v) => !v)}
                  className="px-4 py-1.5 rounded-full border border-pink-300 text-[#c2185b] font-semibold flex items-center gap-2"
                >
                  <Pencil className="w-4 h-4" />
                  {editingProfile ? "Cancel" : "Edit"}
                </button>
              </div>
              <div className="divide-y divide-pink-100 text-sm">
                <div className="flex items-center gap-3 py-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                    <User className="w-5 h-5 text-[#c2185b]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-500">Name</p>
                    {editingProfile ? (
                      <div className="flex gap-2">
                        <input
                          value={profile.firstName}
                          onChange={(e) =>
                            setProfile((p) => ({
                              ...p,
                              firstName: e.target.value,
                            }))
                          }
                          placeholder="First name"
                          className="w-1/2 px-3 py-2 border border-pink-200 rounded-lg"
                        />
                        <input
                          value={profile.lastName}
                          onChange={(e) =>
                            setProfile((p) => ({
                              ...p,
                              lastName: e.target.value,
                            }))
                          }
                          placeholder="Last name"
                          className="w-1/2 px-3 py-2 border border-pink-200 rounded-lg"
                        />
                      </div>
                    ) : (
                      <p className="text-gray-900 font-semibold">
                        {fullName || "—"}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 py-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#c2185b]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-500">Phone Number</p>
                    {editingProfile ? (
                      <input
                        value={profile.phone}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="+1 555 123 4567"
                        className="w-full px-3 py-2 border border-pink-200 rounded-lg"
                      />
                    ) : (
                      <p className="text-gray-900 font-semibold">
                        {profile.phone || "—"}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 py-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#c2185b]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-500">Email</p>
                    {editingProfile ? (
                      <input
                        value={profile.email}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        className="w-full px-3 py-2 border border-pink-200 rounded-lg"
                      />
                    ) : (
                      <p className="text-gray-900 font-semibold">
                        {profile.email || "—"}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 py-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#c2185b]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-500">Home Address</p>
                    {editingProfile ? (
                      <textarea
                        value={profile.address}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, address: e.target.value }))
                        }
                        placeholder="123 Market St, San Francisco, CA"
                        className="w-full px-3 py-2 border border-pink-200 rounded-lg"
                        rows={2}
                      />
                    ) : (
                      <p className="text-gray-900 font-semibold">
                        {profile.address || "—"}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3 py-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                    <Mic className="w-5 h-5 text-[#c2185b]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-500">Emergency Phrase</p>
                    {editingProfile ? (
                      <input
                        value={profile.sosPhrase}
                        onChange={(e) =>
                          setProfile((p) => ({
                            ...p,
                            sosPhrase: e.target.value,
                          }))
                        }
                        placeholder="Save Me"
                        className="w-full px-3 py-2 border border-pink-200 rounded-lg"
                      />
                    ) : (
                      <p className="text-gray-900 font-semibold">
                        {profile.sosPhrase || "Save Me"}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              {editingProfile && (
                <div className="pt-4 flex justify-end gap-3">
                  <button
                    onClick={() => setEditingProfile(false)}
                    className="px-4 py-2 rounded-lg border border-pink-200 text-[#c2185b] font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleProfileSave}
                    disabled={saving}
                    className="px-4 py-2 rounded-lg bg-[#c2185b] text-white font-semibold shadow disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Save"}
                  </button>
                </div>
              )}
            </section>

            {/* Emergency Guardians */}
            <section className="bg-white rounded-2xl shadow p-6 border border-pink-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Emergency Guardians</h2>
                <button
                  onClick={() =>
                    setNewGuardian({
                      id: null,
                      name: "",
                      phone: "",
                      email: "",
                      status: "Active",
                    })
                  }
                  className="px-4 py-2 rounded-lg bg-[#c2185b] text-white font-semibold flex items-center gap-2 shadow"
                >
                  <Plus className="w-4 h-4" />
                  Add New Contact
                </button>
              </div>
              <div className="space-y-4">
                {guardians.map((g) => (
                  <div
                    key={g.id}
                    className="rounded-2xl border border-pink-100 bg-[#fff4f7] p-4 shadow-sm flex items-center gap-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-200 to-gray-300" />
                    <div className="flex-1 min-w-0">
                      <p className="text-base font-semibold text-gray-900">
                        {g.name}
                      </p>
                      <p className="text-sm text-gray-700">{g.phone}</p>
                      {g.email && (
                        <p className="text-xs text-gray-600 truncate">
                          {g.email}
                        </p>
                      )}
                      <div className="flex items-center gap-1 text-sm text-green-700 mt-1">
                        <CheckCircle className="w-4 h-4" />
                        {g.status || "Active"}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleGuardianEdit(g)}
                        className="px-4 py-2 rounded-lg bg-[#c2185b] text-white font-semibold shadow"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleGuardianRemove(g.id)}
                        className="px-4 py-2 rounded-lg border border-[#c2185b] text-[#c2185b] font-semibold flex items-center gap-1"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add/Edit form */}
              <div className="mt-6 p-4 border border-pink-100 rounded-xl bg-[#fffafc] space-y-3">
                <h3 className="text-sm font-semibold text-gray-800">
                  {newGuardian.id ? "Edit Contact" : "Add New Contact"}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    value={newGuardian.name}
                    onChange={(e) =>
                      setNewGuardian((c) => ({ ...c, name: e.target.value }))
                    }
                    placeholder="Name"
                    className="w-full px-3 py-2 border border-pink-200 rounded-lg"
                  />
                  <input
                    value={newGuardian.phone}
                    onChange={(e) =>
                      setNewGuardian((c) => ({ ...c, phone: e.target.value }))
                    }
                    placeholder="Phone"
                    className="w-full px-3 py-2 border border-pink-200 rounded-lg"
                  />
                  <input
                    value={newGuardian.email}
                    onChange={(e) =>
                      setNewGuardian((c) => ({ ...c, email: e.target.value }))
                    }
                    placeholder="Email (optional)"
                    className="w-full px-3 py-2 border border-pink-200 rounded-lg sm:col-span-2"
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={resetGuardianForm}
                    className="px-4 py-2 rounded-lg border border-pink-200 text-[#c2185b] font-semibold"
                  >
                    Clear
                  </button>
                  <button
                    onClick={handleGuardianSave}
                    disabled={saving || !newGuardian.name || !newGuardian.phone}
                    className="px-4 py-2 rounded-lg bg-[#c2185b] text-white font-semibold shadow disabled:opacity-60"
                  >
                    {saving ? "Saving..." : newGuardian.id ? "Update" : "Save"}
                  </button>
                </div>
              </div>
            </section>
          </div>

          <EmergencyContacts />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-pink-200/70 bg-white/70 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center md:justify-between gap-3 text-sm text-gray-600">
          <p>© 2024 SafeHer</p>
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
