import React, { useState } from "react";
import { motion } from "framer-motion";

const techniques = [
  {
    title: "Wrist Release",
    emoji: "✊",
    desc: "If someone grabs your wrist, rotate your arm towards their thumb (the weakest point of the grip) and pull sharply.",
    tip: "Always move toward the thumb — it's the weakest link.",
  },
  {
    title: "Palm Strike",
    emoji: "🤚",
    desc: "Use the heel of your palm to strike the attacker's nose or chin upward. More effective than a closed fist, less injury risk to yourself.",
    tip: "Aim for the nose or chin for maximum impact.",
  },
  {
    title: "Knee Strike",
    emoji: "🦵",
    desc: "If someone grabs you from the front, thrust your knee up sharply into their midsection or groin.",
    tip: "Works well in close-range situations.",
  },
  {
    title: "Elbow Strike",
    emoji: "💪",
    desc: "Your elbow is one of the hardest points on your body. Drive it backward into an attacker who grabs from behind.",
    tip: "Best for close-range attacks from behind.",
  },
  {
    title: "Escape Bear Hug",
    emoji: "🐻",
    desc: "Drop your weight suddenly, stomp on the attacker's foot, then drive your elbow back into their ribs. Create space and run.",
    tip: "Drop weight + stomp + elbow = escape.",
  },
  {
    title: "Awareness is #1",
    emoji: "👁️",
    desc: "The best self-defense is situational awareness. Avoid isolated areas at night, trust your gut, and keep your phone charged.",
    tip: "Avoid danger before it happens.",
  },
];

const SelfDefencePage = () => {
  const [active, setActive] = useState(null);

  return (
    <motion.div
      className="max-w-4xl mx-auto p-6 mt-6 mb-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-4xl font-bold text-center text-[#1565C0] mb-2">🥋 Self-Defense for Men</h1>
      <p className="text-center text-gray-500 mb-8">
        Learn simple, effective techniques to protect yourself. No martial arts experience needed.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {techniques.map((t, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-xl shadow-md p-5 cursor-pointer hover:shadow-lg border-l-4 border-[#1565C0]"
            whileHover={{ scale: 1.02 }}
            onClick={() => setActive(active === i ? null : i)}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{t.emoji}</span>
              <h3 className="text-lg font-bold text-gray-800">{t.title}</h3>
            </div>
            <p className="text-gray-600 text-sm">{t.desc}</p>
            {active === i && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 bg-blue-50 rounded-lg p-3 text-blue-700 text-sm font-semibold"
              >
                💡 Tip: {t.tip}
              </motion.div>
            )}
            <p className="text-xs text-blue-400 mt-2">{active === i ? "▲ Hide tip" : "▼ Show tip"}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 bg-yellow-50 border border-yellow-300 rounded-xl p-5 text-center">
        <p className="text-yellow-800 font-semibold">
          ⚠️ Self-defense is a last resort. Always try to de-escalate, create distance, and run to safety first. These techniques are for emergencies only.
        </p>
      </div>
    </motion.div>
  );
};

export default SelfDefencePage;
