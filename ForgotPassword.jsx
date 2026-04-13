import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!email) { toast.error("Please enter your email!"); return; }
    setLoading(true);
    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/v1/user/forgot-password`, { email });
      toast.success("Reset link sent to your email! 📧");
      navigate("/auth");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-[#1565C0] mb-2">🔑 Forgot Password</h2>
        <p className="text-gray-500 text-sm mb-6">
          Enter your registered email. We'll send you a reset link.
        </p>

        <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:border-blue-400 mb-4"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-[#1565C0] text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>

        <p
          onClick={() => navigate("/auth")}
          className="text-center text-blue-600 text-sm mt-4 cursor-pointer hover:underline"
        >
          ← Back to Login
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
