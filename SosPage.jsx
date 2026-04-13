import React, { useState, useEffect } from "react";
import axios from "axios";
import Loader from "../components/loader/Loader";

const SosPage = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [contacts, setContacts] = useState([]);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("sosNumbers")) || [];
    setContacts(saved);
  }, []);

  const formatPhoneNumber = (number) => {
    let n = number.trim();
    if (!n.startsWith("+91")) n = "+91" + n.replace(/^0+/, "");
    return n;
  };

  const savePhoneNumber = () => {
    if (!phoneNumber.trim()) {
      setStatus("❌ Please enter a valid phone number!");
      return;
    }
    const formatted = formatPhoneNumber(phoneNumber);
    if (contacts.includes(formatted)) {
      setStatus("⚠️ This number is already saved!");
      return;
    }
    const updated = [...contacts, formatted];
    setContacts(updated);
    localStorage.setItem("sosNumbers", JSON.stringify(updated));
    setPhoneNumber("");
    setStatus("✅ Emergency contact saved!");
  };

  const deleteContact = (number) => {
    const updated = contacts.filter((c) => c !== number);
    setContacts(updated);
    localStorage.setItem("sosNumbers", JSON.stringify(updated));
  };

  const sendSOS = async (toNumber) => {
    if (!toNumber) { setStatus("❌ No emergency number set!"); return; }
    setIsLoading(true);
    if ("geolocation" in navigator) {
      setStatus("📍 Fetching location...");
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          const message = `\n🚨 SOS Alert! 🚨\nI'm in danger! Please help me immediately!\n📍 My Location: https://www.google.com/maps?q=${latitude},${longitude}`;
          try {
            await axios.post(
              `${import.meta.env.VITE_BACKEND_URL}/api/v1/user/send-message`,
              { to: toNumber, message }
            );
            setStatus(`🚀 SOS sent to ${toNumber}!`);
          } catch {
            setStatus("❌ Failed to send SOS!");
          } finally {
            setIsLoading(false);
          }
        },
        (err) => { setStatus("❌ Location error: " + err.message); setIsLoading(false); }
      );
    } else {
      setStatus("❌ Geolocation not supported!");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 p-4">
      <div className="p-6 max-w-md w-full bg-white shadow-lg rounded-xl">
        <h2 className="text-2xl font-bold mb-2 text-[#1565C0]">🚨 SOS Emergency Alert</h2>
        <p className="text-gray-500 text-sm mb-4">Add trusted contacts. In danger, send your live location to them instantly.</p>

        <input
          type="text"
          placeholder="Enter emergency phone number (e.g. 9876543210)"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className="w-full p-2 border rounded mb-2 focus:outline-none focus:border-blue-400"
        />
        <button
          onClick={savePhoneNumber}
          className="w-full bg-[#1565C0] text-white p-2 rounded mb-4 hover:bg-blue-700"
        >
          Save Emergency Contact
        </button>

        {contacts.length > 0 && (
          <div className="mb-4">
            <h3 className="text-lg font-bold mb-2">📞 Saved Contacts:</h3>
            {contacts.map((contact, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-gray-100 p-2 rounded mb-2"
              >
                <p className="text-lg">{contact}</p>
                {isLoading ? (
                  <Loader />
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => sendSOS(contact)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Send SOS
                    </button>
                    <button
                      onClick={() => deleteContact(contact)}
                      className="bg-gray-400 text-white px-2 py-1 rounded"
                    >
                      ❌
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {status && <p className="mt-2 text-sm font-medium">{status}</p>}
      </div>
    </div>
  );
};

export default SosPage;
