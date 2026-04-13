import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const services = [
  { title: "🚨 SOS Emergency Alert", desc: "Send your live location to trusted contacts instantly in emergencies.", route: "/sos" },
  { title: "📢 Emergency Siren", desc: "Activate a loud siren alarm to attract attention and deter attackers.", route: "/siren" },
  { title: "📞 Fake Emergency Call", desc: "Simulate an incoming call to escape uncomfortable or dangerous situations.", route: "/fakeCall" },
  { title: "⚖️ Legal Awareness", desc: "Know your rights — protection against false cases, custody, domestic abuse laws and more.", route: "/awareness" },
  { title: "🧠 Mental Health Support", desc: "Mood check-in, mental health tips, and helpline numbers for men.", route: "/mentalHealth" },
  { title: "🏠 Domestic Abuse Help", desc: "Resources, steps, and helplines for men facing domestic abuse.", route: "/domesticAbuse" },
  { title: "🥋 Self-Defense Tutor", desc: "Learn simple, effective self-defense techniques with no prior training needed.", route: "/selfDefence" },
  { title: "📍 Find Help Nearby", desc: "Locate police stations, hospitals, and legal aid centers near you.", route: "/nearbyPlace" },
  { title: "🤖 AI Chatbot", desc: "Talk confidentially to our AI chatbot for guidance, support, and information.", route: "/" },
];

const ServicesPage = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto p-6 mt-6 mb-6">
      <h1 className="text-4xl font-bold text-center text-[#1565C0] mb-2">🛡️ Our Services</h1>
      <p className="text-center text-gray-500 mb-8">
        Everything you need to stay safe, informed, and supported.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={i}
            onClick={() => navigate(s.route)}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl hover:bg-blue-50 cursor-pointer transition"
            whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <h3 className="text-lg font-bold text-gray-800 mb-2">{s.title}</h3>
            <p className="text-gray-500 text-sm">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
