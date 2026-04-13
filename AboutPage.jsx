import React from "react";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const AboutPage = () => {
  return (
    <motion.div
      className="max-w-4xl mx-auto p-6 mt-6 mb-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="text-center mb-10">
        <Shield size={60} className="text-[#1565C0] mx-auto mb-3" />
        <h1 className="text-4xl font-bold text-[#1565C0]">About Rakshak</h1>
        <p className="text-gray-500 mt-3 text-lg">
          A platform dedicated to men's safety, mental health, and legal empowerment.
        </p>
      </div>

      <div className="bg-blue-50 rounded-xl p-6 shadow-md mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">🎯 Our Mission</h2>
        <p className="text-gray-600 leading-relaxed">
          Rakshak was built because we believe every person deserves safety and support — regardless of gender.
          Men's safety concerns are often overlooked. We are here to change that by providing easy-to-use tools,
          legal resources, mental health support, and emergency features — all in one place.
        </p>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">💡 Why Rakshak?</h2>
        <ul className="space-y-3 text-gray-600">
          <li>✅ Men face domestic abuse, false allegations, and mental health struggles that go unaddressed.</li>
          <li>✅ Existing safety apps are primarily focused on women — there's a gap we want to fill.</li>
          <li>✅ We provide instant emergency tools: SOS, siren, and fake call to help men in danger.</li>
          <li>✅ We offer legal awareness about men's rights in India, which most people are unaware of.</li>
          <li>✅ Mental health is a priority — we offer support, tips, and helpline numbers.</li>
        </ul>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">🏗️ Tech Stack</h2>
        <div className="flex flex-wrap gap-3">
          {["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Framer Motion", "Vite"].map((tech, i) => (
            <span key={i} className="bg-blue-100 text-blue-700 font-semibold px-4 py-2 rounded-full text-sm">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-[#1565C0] text-white rounded-xl p-6 shadow-md text-center">
        <h2 className="text-2xl font-bold mb-2">🙏 Our Commitment</h2>
        <p className="text-blue-100">
          We are committed to building a safe, stigma-free space where men can seek help without shame.
          Your safety is our priority. You are not alone. 💙
        </p>
      </div>
    </motion.div>
  );
};

export default AboutPage;
