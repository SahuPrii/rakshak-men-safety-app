import React, { useContext } from "react";
import FeatureGrid from "./FeatureGrid";
import { AuthContext } from "../context/AuthProvider";

const HeroSection = () => {
  const { setIsChatOpen, darkMode } = useContext(AuthContext);
  return (
    <div>
      <div className="bg-gradient-to-r from-[#1565C0] to-[#1E88E5] dark:from-[#0A1628] dark:to-[#0D2137] h-auto w-full flex items-center justify-center text-white text-2xl font-bold p-8 md:p-9 transition-colors duration-300">
        <div className="max-w-8xl text-center">
          <h1 className="text-3xl md:text-4xl font-bold">
            🛡️ Empowering Men with AI-Driven Safety & Support Solutions
          </h1>
          <p className="text-lg md:text-xl md:pt-10 pt-6 text-blue-100">
            Your trusted companion for safety, mental health, legal rights & emergency help.
          </p>
          <div className="mt-6 flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => setIsChatOpen(true)}
              className="bg-white font-bold text-[#1565C0] px-8 py-3.5 rounded-xl transition hover:bg-gray-100 shadow-lg"
            >
              🤖 Talk to AI Chatbot
            </button>
            <a
              href="/helplines"
              className="bg-red-500 hover:bg-red-600 font-bold text-white px-8 py-3.5 rounded-xl transition shadow-lg"
            >
              📞 Quick Helplines
            </a>
          </div>
        </div>
      </div>

      <div className={`min-h-screen flex flex-col items-center justify-start transition-colors duration-300 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
        <FeatureGrid />
      </div>
    </div>
  );
};

export default HeroSection;
