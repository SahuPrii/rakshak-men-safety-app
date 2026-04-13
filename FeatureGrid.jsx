import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthProvider";

const features = [
  { title: "Loud Siren",          description: "Triggers an alarm in emergencies.",          emoji: "📢", route: "/siren" },
  { title: "Emergency Call",      description: "Fake call to escape danger.",                emoji: "📞🎭", route: "/fakeCall" },
  { title: "SOS Emergency Alert", description: "Sends location & alert to contacts.",        emoji: "🚨", route: "/sos" },
  { title: "📞 Quick Helplines",  description: "Tap to call all emergency helplines.",       emoji: "☎️", route: "/helplines" },
  { title: "Legal Awareness",     description: "Know your rights & legal help.",             emoji: "⚖️", route: "/awareness" },
  { title: "Mental Health",       description: "Mood tracker, tips & support.",              emoji: "🧠", route: "/mentalHealth" },
  { title: "Domestic Abuse Help", description: "Signs, steps & helplines for men.",          emoji: "🏠🆘", route: "/domesticAbuse" },
  { title: "Self-Defense Tutor",  description: "Learn techniques for safety.",               emoji: "🥋", route: "/selfDefence" },
  { title: "Find Help Nearby",    description: "Locate hospitals & police stations.",        emoji: "📍", route: "/nearbyPlace" },
];

const FeatureGrid = () => {
  const navigate = useNavigate();
  const { darkMode } = useContext(AuthContext);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className={`text-2xl font-bold text-center mb-6 ${darkMode ? "text-white" : "text-gray-800"}`}>
        Safety & Support Features
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className={`shadow-md rounded-xl p-7 text-center cursor-pointer transition-all ${
              darkMode
                ? "bg-gray-800 hover:bg-gray-700 text-white"
                : "bg-white hover:bg-blue-50 text-gray-800"
            }`}
            onClick={() => navigate(feature.route)}
            whileHover={{ scale: 1.04, y: -4 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <motion.span
              className="text-4xl inline-block mb-3"
              whileHover={{ rotateY: 360, scale: 1.3, transition: { duration: 0.8 } }}
            >
              {feature.emoji}
            </motion.span>
            <h3 className="text-lg font-semibold">{feature.title}</h3>
            <p className={`text-sm mt-1 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FeatureGrid;
