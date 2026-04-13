import React, { useState } from "react";
import { motion } from "framer-motion";

const tips = [
  { emoji: "🧘", title: "Practice Mindfulness", desc: "Spend 10 minutes daily in meditation or deep breathing. It significantly reduces stress and anxiety." },
  { emoji: "🏋️", title: "Exercise Regularly", desc: "Physical activity releases endorphins that improve mood. Even a 30-minute walk helps." },
  { emoji: "😴", title: "Prioritize Sleep", desc: "7–8 hours of quality sleep is essential for mental wellbeing. Avoid screens before bedtime." },
  { emoji: "💬", title: "Talk to Someone", desc: "Share your feelings with a trusted friend, family member, or therapist. You don't have to carry it alone." },
  { emoji: "📵", title: "Limit Social Media", desc: "Constant comparison on social media worsens self-esteem. Take breaks regularly." },
  { emoji: "📓", title: "Journaling", desc: "Write down your thoughts and emotions. It helps process feelings and find clarity." },
];

const helplines = [
  { name: "iCall (TISS)", number: "9152987821" },
  { name: "Vandrevala Foundation", number: "1860-2662-345" },
  { name: "NIMHANS", number: "080-46110007" },
  { name: "Snehi Helpline", number: "044-24640050" },
];

const MentalHealthPage = () => {
  const [mood, setMood] = useState(null);

  const moods = ["😢", "😟", "😐", "🙂", "😄"];

  return (
    <motion.div
      className="max-w-4xl mx-auto p-6 mt-6 mb-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-4xl font-bold text-center text-[#1565C0] mb-2">🧠 Men's Mental Health</h1>
      <p className="text-center text-gray-500 mb-8">
        It's okay to not be okay. Seeking help is a sign of strength, not weakness.
      </p>

      {/* Mood Check-in */}
      <div className="bg-blue-50 rounded-xl p-6 mb-6 shadow-md text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-3">How are you feeling today?</h2>
        <div className="flex justify-center gap-4 text-4xl">
          {moods.map((m, i) => (
            <button
              key={i}
              onClick={() => setMood(i)}
              className={`transition-transform hover:scale-125 ${mood === i ? "scale-125 ring-2 ring-blue-400 rounded-full" : ""}`}
            >
              {m}
            </button>
          ))}
        </div>
        {mood !== null && (
          <p className="mt-4 text-blue-700 font-semibold">
            {mood <= 1 ? "We're here for you 💙 Please consider reaching out to a helpline below." :
             mood === 2 ? "Hang in there. Try one of the tips below 💪" :
             "Glad you're feeling okay! Keep going 🌟"}
          </p>
        )}
      </div>

      {/* Tips */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4">💡 Mental Health Tips for Men</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {tips.map((tip, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition"
            whileHover={{ scale: 1.02 }}
          >
            <div className="text-3xl mb-2">{tip.emoji}</div>
            <h3 className="font-bold text-gray-800 text-lg">{tip.title}</h3>
            <p className="text-gray-500 text-sm mt-1">{tip.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Helplines */}
      <div className="bg-red-50 rounded-xl p-6 shadow-md">
        <h2 className="text-2xl font-bold text-red-700 mb-4">📞 Mental Health Helplines (India)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {helplines.map((h, i) => (
            <div key={i} className="bg-white rounded-lg p-4 shadow flex justify-between items-center">
              <span className="font-semibold text-gray-700">{h.name}</span>
              <a href={`tel:${h.number}`} className="text-blue-600 font-bold hover:underline">{h.number}</a>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default MentalHealthPage;
