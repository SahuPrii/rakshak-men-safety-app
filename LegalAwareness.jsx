import React from "react";
import { motion } from "framer-motion";

const LegalAwareness = () => {
  return (
    <motion.div
      className="max-w-4xl mx-auto p-6 bg-white shadow-xl rounded-lg mt-6 mb-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.h1
        className="text-4xl font-bold text-center text-[#1565C0] mb-6"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        ⚖️ Legal Awareness for Men's Safety
      </motion.h1>

      <motion.div className="mb-6 bg-blue-50 p-4 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">👨‍⚖️ Your Legal Rights as a Man</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>📌 <strong>Right to Self-Defense</strong>: Men can protect themselves if attacked (Section 96–106 IPC).</li>
          <li>📌 <strong>Protection Against False 498A Cases</strong>: Men can approach the court if falsely accused of dowry harassment.</li>
          <li>📌 <strong>Domestic Violence Against Men</strong>: Men facing physical/mental abuse can file a complaint under IPC Section 498.</li>
          <li>📌 <strong>Child Custody Rights</strong>: Fathers have equal rights to apply for child custody (Hindu Minority & Guardianship Act).</li>
          <li>📌 <strong>Protection Against Stalking</strong>: Men can file FIR under Section 354D IPC for stalking by anyone.</li>
          <li>📌 <strong>Right to Legal Aid</strong>: Every person has the right to free legal aid (Article 39A, Constitution of India).</li>
        </ul>
      </motion.div>

      <motion.div className="mb-6 bg-red-50 p-4 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-red-700 mb-2">📞 Emergency Helpline Numbers</h2>
        <p className="text-gray-700">🚔 <strong>Police</strong>: <strong>100</strong></p>
        <p className="text-gray-700">🏥 <strong>Medical Emergency</strong>: <strong>108</strong></p>
        <p className="text-gray-700">🆘 <strong>Men's Helpline (SIF)</strong>: <strong>1800-419-7711</strong></p>
        <p className="text-gray-700">⚖️ <strong>Legal Aid Services</strong>: <strong>15100</strong></p>
        <p className="text-gray-700">🧠 <strong>iCall Mental Health</strong>: <strong>9152987821</strong></p>
        <p className="text-gray-700">🆘 <strong>Cyber Crime Helpline</strong>: <strong>1930</strong></p>
      </motion.div>

      <motion.div className="mb-6 bg-yellow-50 p-4 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-yellow-700 mb-2">🚔 How to Report a False Case / Abuse?</h2>
        <ol className="list-decimal ml-6 text-gray-700 space-y-1">
          <li>Contact <strong>100 (Police)</strong> or visit the nearest police station.</li>
          <li>File an <strong>FIR (First Information Report)</strong>.</li>
          <li>Contact <strong>Save Indian Family Foundation (SIFF)</strong> for legal guidance.</li>
          <li>For cybercrime / online harassment, report at <a href="https://cybercrime.gov.in" className="text-blue-600 underline" target="_blank" rel="noreferrer">cybercrime.gov.in</a>.</li>
          <li>Approach the <strong>District Legal Services Authority (DLSA)</strong> for free legal aid.</li>
        </ol>
      </motion.div>

      <motion.div className="mb-6 bg-green-50 p-4 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-green-700 mb-2">🏛️ Important Laws Men Should Know</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-1">
          <li><strong>IPC Section 191</strong>: Protection against false testimony / false FIR.</li>
          <li><strong>IPC Section 499</strong>: Defamation — protection against false accusations.</li>
          <li><strong>IPC Section 354D</strong>: Stalking law applicable to all genders.</li>
          <li><strong>Hindu Minority & Guardianship Act</strong>: Fathers' rights in custody matters.</li>
          <li><strong>Protection of Men Act</strong>: States like Maharashtra have special cells for men facing harassment.</li>
        </ul>
      </motion.div>

      <motion.div className="bg-blue-100 p-4 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-blue-700 mb-2">🔗 Useful Resources</h2>
        <ul className="space-y-2 text-blue-700">
          <li><a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="underline">🌐 Cyber Crime Portal India</a></li>
          <li><a href="https://nalsa.gov.in" target="_blank" rel="noreferrer" className="underline">🌐 National Legal Services Authority (NALSA)</a></li>
          <li><a href="https://savefamily.in" target="_blank" rel="noreferrer" className="underline">🌐 Save Indian Family Foundation</a></li>
        </ul>
      </motion.div>
    </motion.div>
  );
};

export default LegalAwareness;
