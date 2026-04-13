import React, { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon. 💙");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <motion.div
      className="max-w-3xl mx-auto p-6 mt-6 mb-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-4xl font-bold text-center text-[#1565C0] mb-2">📬 Contact Us</h1>
      <p className="text-center text-gray-500 mb-8">
        Have questions, feedback or need help? We're here for you.
      </p>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:border-blue-400"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:border-blue-400"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="How can we help you?"
              rows={5}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:border-blue-400 resize-none"
            />
          </div>
          <button
            onClick={handleSubmit}
            className="w-full bg-[#1565C0] text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Send Message 📤
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="bg-blue-50 rounded-xl p-4 shadow">
          <p className="text-2xl mb-1">📧</p>
          <p className="font-semibold text-gray-700">Email</p>
          <p className="text-sm text-blue-600">support@rakshak.in</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 shadow">
          <p className="text-2xl mb-1">📞</p>
          <p className="font-semibold text-gray-700">Helpline</p>
          <p className="text-sm text-blue-600">1800-419-7711</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 shadow">
          <p className="text-2xl mb-1">🕐</p>
          <p className="font-semibold text-gray-700">Support Hours</p>
          <p className="text-sm text-blue-600">24/7 Available</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;
