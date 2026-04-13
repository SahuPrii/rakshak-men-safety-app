import React, { useContext } from "react";
import { Shield } from "lucide-react";
import { AuthContext } from "../context/AuthProvider";

const Footer = () => {
  const { darkMode } = useContext(AuthContext);
  return (
    <footer className={`py-10 mt-10 transition-colors duration-300 ${darkMode ? "bg-gray-900 border-t border-gray-800" : "bg-[#0D47A1]"} text-white`}>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Shield size={28} />
            <h2 className="text-2xl font-bold">Rakshak</h2>
          </div>
          <p className="text-blue-200 text-sm">
            Dedicated to men's safety, mental health, and legal empowerment. You are not alone.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-blue-200 text-sm">
            {["/", "/about", "/services", "/helplines", "/blog", "/contact"].map((path, i) => (
              <li key={i}>
                <a href={path} className="hover:text-white transition capitalize">
                  {path === "/" ? "Home" : path.replace("/", "").replace(/([A-Z])/g, " $1")}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Emergency Helplines</h3>
          <ul className="space-y-2 text-blue-200 text-sm">
            <li>🚔 Police: <a href="tel:100" className="font-bold text-white hover:underline">100</a></li>
            <li>🏥 Medical: <a href="tel:108" className="font-bold text-white hover:underline">108</a></li>
            <li>🆘 National Emergency: <a href="tel:112" className="font-bold text-white hover:underline">112</a></li>
            <li>📞 Men's Helpline: <a href="tel:18004197711" className="font-bold text-white hover:underline">1800-419-7711</a></li>
            <li>🧠 iCall Mental Health: <a href="tel:9152987821" className="font-bold text-white hover:underline">9152987821</a></li>
          </ul>
        </div>
      </div>

      <div className="text-center text-blue-300 text-sm mt-8 border-t border-blue-800 pt-4">
        © 2025 Rakshak. Made with 💙 for Men's Safety & Wellbeing.
      </div>
    </footer>
  );
};

export default Footer;
