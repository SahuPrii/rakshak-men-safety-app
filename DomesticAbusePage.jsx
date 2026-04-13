import React from "react";
import { motion } from "framer-motion";

const signs = [
  "Constant criticism, humiliation or verbal abuse",
  "Physical violence — hitting, slapping, throwing objects",
  "Threats to harm you, children, or your loved ones",
  "Controlling finances — restricting your access to money",
  "Isolation from friends and family",
  "False accusations or threats to file false police cases",
  "Destroying your property or belongings",
  "Monitoring your phone, emails, and movements",
];

const steps = [
  { step: "1", title: "Recognize It", desc: "Understand that what is happening is abuse. It is not your fault." },
  { step: "2", title: "Document Everything", desc: "Keep records of incidents — dates, times, photos of injuries, screenshots of messages." },
  { step: "3", title: "Reach Out", desc: "Talk to a trusted friend, family member, or counselor. You don't have to face this alone." },
  { step: "4", title: "Contact Helpline", desc: "Call the men's helpline 1800-419-7711 for confidential support and guidance." },
  { step: "5", title: "File a Complaint", desc: "Visit your nearest police station and file an FIR. You have every right to do so." },
  { step: "6", title: "Seek Legal Aid", desc: "Contact NALSA (15100) or SIFF for free legal assistance." },
];

const DomesticAbusePage = () => {
  return (
    <motion.div
      className="max-w-4xl mx-auto p-6 mt-6 mb-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-4xl font-bold text-center text-[#1565C0] mb-2">🏠 Domestic Abuse — Men Matter Too</h1>
      <p className="text-center text-gray-500 mb-8">
        1 in 3 victims of domestic abuse is male. You are not alone. Help is available.
      </p>

      {/* Signs */}
      <div className="bg-red-50 rounded-xl p-6 mb-6 shadow-md">
        <h2 className="text-2xl font-semibold text-red-700 mb-4">⚠️ Signs of Domestic Abuse</h2>
        <ul className="space-y-2">
          {signs.map((sign, i) => (
            <li key={i} className="flex items-start gap-2 text-gray-700">
              <span className="text-red-500 font-bold mt-1">•</span>
              {sign}
            </li>
          ))}
        </ul>
      </div>

      {/* Steps */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">🚶 What To Do — Step by Step</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-xl p-5 shadow-md border-l-4 border-[#1565C0]"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-8 h-8 bg-[#1565C0] text-white rounded-full flex items-center justify-center font-bold mb-2">
              {s.step}
            </div>
            <h3 className="font-bold text-gray-800">{s.title}</h3>
            <p className="text-gray-500 text-sm mt-1">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Helplines */}
      <div className="bg-blue-50 rounded-xl p-6 shadow-md mb-6">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">📞 Helplines for Men</h2>
        <div className="space-y-3">
          <div className="bg-white p-3 rounded-lg flex justify-between items-center shadow">
            <span className="font-semibold">🆘 SIF Men's Helpline</span>
            <a href="tel:1800-419-7711" className="text-blue-600 font-bold">1800-419-7711</a>
          </div>
          <div className="bg-white p-3 rounded-lg flex justify-between items-center shadow">
            <span className="font-semibold">🚔 Police</span>
            <a href="tel:100" className="text-blue-600 font-bold">100</a>
          </div>
          <div className="bg-white p-3 rounded-lg flex justify-between items-center shadow">
            <span className="font-semibold">⚖️ Legal Aid (NALSA)</span>
            <a href="tel:15100" className="text-blue-600 font-bold">15100</a>
          </div>
          <div className="bg-white p-3 rounded-lg flex justify-between items-center shadow">
            <span className="font-semibold">🧠 iCall Mental Health</span>
            <a href="tel:9152987821" className="text-blue-600 font-bold">9152987821</a>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-5 shadow-md text-center">
        <p className="text-yellow-800 font-semibold text-lg">
          💛 Remember: Asking for help is an act of courage, not weakness.
          Your safety and wellbeing matter.
        </p>
      </div>
    </motion.div>
  );
};

export default DomesticAbusePage;
