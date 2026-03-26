import { useEffect, useState } from "react";
import {
  loadEmergencyContacts,
  saveEmergencyContacts,
  clearEmergencyContacts,
} from "@/lib/emergencyContactsStorage.js";

const phonePattern = /^\+?\d[\d\s-]{7,}$/;

const normalizePhone = (value) => value.replace(/\D/g, "");

export default function EmergencyContacts() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    setContacts(loadEmergencyContacts());
  }, []);

  useEffect(() => {
    saveEmergencyContacts(contacts);
  }, [contacts]);

  const reachedLimit = contacts.length >= 5;

  const updateForm = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const phone = form.phone.trim();

    if (!name || !phone) {
      setError("Please fill in both name and phone number.");
      return;
    }
    if (!phonePattern.test(phone)) {
      setError("Enter a valid phone number (e.g., +1 555 123 4567).");
      return;
    }
    if (reachedLimit) {
      setError("You can save up to 5 contacts only.");
      return;
    }
    if (
      contacts.some(
        (contact) => normalizePhone(contact.phone) === normalizePhone(phone),
      )
    ) {
      setError("This phone number is already in your list.");
      return;
    }

    const newContact = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}`,
      name,
      phone,
    };

    setContacts((prev) => [...prev, newContact]);
    setForm({ name: "", phone: "" });
    setError("");
  };

  const handleDelete = (id) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  };

  const handleDeleteAll = () => {
    if (!contacts.length) return;
    const confirmed = window.confirm(
      "Are you sure you want to delete all saved emergency contacts?",
    );
    if (confirmed) {
      clearEmergencyContacts();
      setContacts([]);
    }
  };

  const handleUseForSOS = (contact) => {
    console.log(
      `[EmergencyContacts] Using ${contact.name} (${contact.phone}) for SOS`,
    );
  };

  return (
    <section className="rounded-2xl border border-pink-100 bg-white p-6 shadow">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold text-gray-900">
          Emergency Contacts
        </h2>
        <p className="text-sm text-gray-600">
          Save up to five trusted contacts. They stay here even after you
          refresh.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={form.name}
            onChange={(e) => updateForm("name", e.target.value)}
            placeholder="Name"
            className="rounded-lg border border-pink-200 px-3 py-2 text-sm focus:border-pink-400 focus:outline-none"
          />
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => updateForm("phone", e.target.value)}
            placeholder="Phone number"
            className="rounded-lg border border-pink-200 px-3 py-2 text-sm focus:border-pink-400 focus:outline-none"
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={reachedLimit}
          className="w-full rounded-lg bg-[#c2185b] px-4 py-2 text-sm font-semibold text-white shadow disabled:opacity-60"
        >
          {reachedLimit ? "Limit Reached" : "Add Contact"}
        </button>
      </form>

      <ul className="mt-6 space-y-3">
        {contacts.length === 0 && (
          <li className="rounded-lg border border-dashed border-pink-200 bg-[#fff7fa] px-4 py-3 text-sm text-gray-600">
            No emergency contacts yet. Add someone you trust.
          </li>
        )}
        {contacts.map((contact) => (
          <li
            key={contact.id}
            className="flex flex-col gap-3 rounded-xl border border-pink-100 bg-[#fff4f7] px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-semibold text-gray-900">{contact.name}</p>
              <p className="text-sm text-gray-700">{contact.phone}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleUseForSOS(contact)}
                className="rounded-lg border border-pink-300 px-3 py-1.5 text-sm font-semibold text-[#c2185b]"
              >
                Use for SOS
              </button>
              <button
                type="button"
                onClick={() => handleDelete(contact.id)}
                className="rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-red-600 shadow"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {contacts.length > 0 && (
        <button
          type="button"
          onClick={handleDeleteAll}
          className="mt-4 w-full rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 shadow-sm"
        >
          Delete All Saved Contacts
        </button>
      )}
    </section>
  );
}
