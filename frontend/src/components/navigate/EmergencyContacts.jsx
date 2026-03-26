/* eslint-disable no-unused-vars */
import { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import {
  UserPlus,
  Phone,
  Trash2,
  User,
  Heart,
  Users,
  AlertCircle,
} from "lucide-react";
import {
  addEmergencyContact,
  removeEmergencyContact,
} from "@/services/mockApi.js";
/* eslint-enable no-unused-vars */

export default function EmergencyContacts({ contacts = [], onContactsChange }) {
  const { user } = useUser();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    relationship: "",
  });
  const [error, setError] = useState("");

  const relationships = [
    { value: "parent", label: "Parent", icon: "👨‍👩‍👧" },
    { value: "sibling", label: "Sibling", icon: "👫" },
    { value: "friend", label: "Friend", icon: "🤝" },
    { value: "spouse", label: "Spouse", icon: "💑" },
    { value: "other", label: "Other", icon: "👤" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.phone || !formData.relationship) {
      setError("Please fill all fields");
      return;
    }

    // Validate phone number
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone.replace(/\D/g, ""))) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }

    const newContact = addEmergencyContact(user?.id, {
      name: formData.name,
      phone: formData.phone,
      relationship: formData.relationship,
    });

    if (newContact) {
      onContactsChange?.([...contacts, newContact]);
      setFormData({ name: "", phone: "", relationship: "" });
      setShowForm(false);
    }
  };

  const handleDelete = (contactId) => {
    if (removeEmergencyContact(user?.id, contactId)) {
      onContactsChange?.(contacts.filter((c) => c.id !== contactId));
    }
  };

  const getRelationshipIcon = (rel) => {
    const found = relationships.find((r) => r.value === rel);
    return found?.icon || "👤";
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 overflow-hidden">
      {/* Header */}
      <div className="bg-linear-to-r from-purple-500 to-pink-500 px-4 py-3 flex items-center justify-between">
        <h3 className="font-semibold text-white flex items-center gap-2">
          <Users className="w-5 h-5" />
          Emergency Contacts
        </h3>
        <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">
          {contacts.length} / 5
        </span>
      </div>

      <div className="p-4">
        {/* Info Banner */}
        {contacts.length < 2 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-amber-800 text-sm font-medium">
                Add at least 2 contacts
              </p>
              <p className="text-amber-600 text-xs">
                They will be notified in case of emergency
              </p>
            </div>
          </div>
        )}

        {/* Contact List */}
        {contacts.length > 0 ? (
          <div className="space-y-2 mb-4">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl group"
              >
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-xl">
                  {getRelationshipIcon(contact.relationship)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {contact.name}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    {contact.phone}
                  </p>
                </div>
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full capitalize">
                  {contact.relationship}
                </span>
                <button
                  onClick={() => handleDelete(contact.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 mb-4">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Heart className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-gray-500 text-sm">No emergency contacts added</p>
          </div>
        )}

        {/* Add Contact Form */}
        {showForm ? (
          <form onSubmit={handleSubmit} className="space-y-3">
            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-2 rounded-lg">
                {error}
              </div>
            )}
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Contact name"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none text-sm"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="10-digit number"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none text-sm"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">
                Relationship
              </label>
              <div className="grid grid-cols-5 gap-2">
                {relationships.map((rel) => (
                  <button
                    key={rel.value}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, relationship: rel.value })
                    }
                    className={`p-2 rounded-xl border text-center transition-all ${
                      formData.relationship === rel.value
                        ? "border-purple-500 bg-purple-50"
                        : "border-gray-200 hover:border-purple-300"
                    }`}
                  >
                    <span className="text-lg block">{rel.icon}</span>
                    <span className="text-xs text-gray-600">{rel.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setError("");
                }}
                className="flex-1 py-2.5 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-linear-to-r from-purple-500 to-purple-600 text-white rounded-xl font-medium hover:from-purple-600 hover:to-purple-700 transition-all text-sm"
              >
                Add Contact
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            disabled={contacts.length >= 5}
            className="w-full py-3 border-2 border-dashed border-purple-300 rounded-xl text-purple-600 font-medium hover:bg-purple-50 hover:border-purple-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <UserPlus className="w-5 h-5" />
            Add Emergency Contact
          </button>
        )}

        {/* Emergency Numbers */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            📞 Emergency Helplines
          </h4>
          <div className="grid grid-cols-3 gap-2 text-center">
            <a
              href="tel:100"
              className="p-2 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
            >
              <p className="font-bold text-red-600">100</p>
              <p className="text-xs text-gray-600">Police</p>
            </a>
            <a
              href="tel:1091"
              className="p-2 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors"
            >
              <p className="font-bold text-pink-600">1091</p>
              <p className="text-xs text-gray-600">Women</p>
            </a>
            <a
              href="tel:112"
              className="p-2 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors"
            >
              <p className="font-bold text-orange-600">112</p>
              <p className="text-xs text-gray-600">Emergency</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
