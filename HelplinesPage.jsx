import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthProvider";

const categories = [
  {
    category: "🚨 Emergency",
    color: "red",
    helplines: [
      { name: "Police", number: "100", desc: "Immediate police help" },
      { name: "Medical Emergency", number: "108", desc: "Ambulance service" },
      { name: "National Emergency", number: "112", desc: "All emergencies" },
    ],
  },
  {
    category: "⚖️ Legal Aid",
    color: "yellow",
    helplines: [
      { name: "Legal Aid (NALSA)", number: "15100", desc: "Free legal services" },
      { name: "Men's Helpline (SIF)", number: "18004197711", desc: "Save Indian Family helpline" },
      { name: "Cyber Crime", number: "1930", desc: "Online harassment and fraud" },
    ],
  },
  {
    category: "🧠 Mental Health",
    color: "blue",
    helplines: [
      { name: "iCall (TISS)", number: "9152987821", desc: "Free mental health support" },
      { name: "Vandrevala Foundation", number: "18602662345", desc: "24/7 mental health helpline" },
      { name: "NIMHANS", number: "08046110007", desc: "National mental health institute" },
    ],
  },
  {
    category: "🏠 Domestic Abuse",
    color: "purple",
    helplines: [
      { name: "Men's Rights Helpline", number: "18004197711", desc: "Domestic abuse support for men" },
      { name: "Police Domestic Cell", number: "100", desc: "Report domestic violence" },
      { name: "Child Helpline", number: "1098", desc: "If children are at risk" },
    ],
  },
];

const colorMap = {
  red:    { bg: "bg-red-50",    border: "border-red-400",    btn: "bg-red-500 hover:bg-red-600",       text: "text-red-600" },
  yellow: { bg: "bg-yellow-50", border: "border-yellow-400", btn: "bg-yellow-500 hover:bg-yellow-600", text: "text-yellow-600" },
  blue:   { bg: "bg-blue-50",   border: "border-blue-400",   btn: "bg-blue-500 hover:bg-blue-600",     text: "text-blue-600" },
  purple: { bg: "bg-purple-50", border: "border-purple-400", btn: "bg-purple-500 hover:bg-purple-600", text: "text-purple-600" },
};

const HelplinesPage = () => {
  const { darkMode } = useContext(AuthContext);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState("");

  const copyNumber = (number, name) => {
    navigator.clipboard.writeText(number);
    setCopied(name);
    setTimeout(() => setCopied(""), 2000);
  };

  const filtered = categories
    .map((cat) => ({
      ...cat,
      helplines: cat.helplines.filter(
        (h) =>
          h.name.toLowerCase().includes(search.toLowerCase()) ||
          h.number.includes(search) ||
          h.desc.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((cat) => cat.helplines.length > 0);

  return (
    <div className={`min-h-screen pb-10 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      <div className="bg-[#1565C0] py-8 px-6 text-center text-white">
        <h1 className="text-3xl font-bold mb-2">📞 Quick Dial Helplines</h1>
        <p className="text-blue-200 text-sm">Tap any number to call instantly. All helplines are free.</p>
      </div>

      <div className="max-w-3xl mx-auto px-4 mt-6">
        <input
          type="text"
          placeholder="Search helplines..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`w-full px-4 py-3 rounded-xl border mb-6 outline-none text-sm ${
            darkMode ? "bg-gray-800 text-white border-gray-600" : "bg-white text-gray-800 border-gray-300"
          }`}
        />

        <a href="tel:112" className="block bg-red-600 hover:bg-red-700 text-white rounded-xl p-5 mb-6 text-center shadow-lg transition">
          <p className="text-3xl font-bold mb-1">🆘 112</p>
          <p className="font-semibold text-lg">National Emergency Number</p>
          <p className="text-red-200 text-sm mt-1">Tap to call immediately</p>
        </a>

        {filtered.map((cat, ci) => {
          const c = colorMap[cat.color];
          return (
            <motion.div
              key={ci}
              className={`rounded-xl border ${c.border} ${c.bg} mb-5 overflow-hidden shadow-sm`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: ci * 0.08 }}
            >
              <div className={`px-5 py-3 font-bold text-lg ${c.text}`}>{cat.category}</div>
              <div className="divide-y divide-gray-200">
                {cat.helplines.map((h, hi) => (
                  <div
                    key={hi}
                    className={`flex items-center justify-between px-5 py-4 ${darkMode ? "bg-gray-800" : "bg-white"}`}
                  >
                    <div>
                      <p className={`font-semibold text-sm ${darkMode ? "text-white" : "text-gray-800"}`}>{h.name}</p>
                      <p className={`text-xs mt-0.5 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{h.desc}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => copyNumber(h.number, h.name)}
                        className={`text-xs px-2 py-1 rounded-lg border ${
                          copied === h.name ? "bg-green-500 text-white border-green-500"
                          : darkMode ? "border-gray-600 text-gray-300" : "border-gray-300 text-gray-600"
                        }`}
                      >
                        {copied === h.name ? "Copied" : "Copy"}
                      </button>
                      <a
                        href={`tel:${h.number}`}
                        className={`${c.btn} text-white px-4 py-2 rounded-lg text-sm font-bold shadow transition`}
                      >
                        📞 {h.number}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            <p className="text-4xl mb-3">🔍</p>
            <p>No helplines found for "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HelplinesPage;
