import React, { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import { User, Mail, Shield } from "lucide-react";

const ProfilePage = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md text-center">
        <div className="w-24 h-24 bg-[#1565C0] rounded-full flex items-center justify-center mx-auto mb-4">
          <User size={48} color="white" />
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-1">{user?.name || "User"}</h2>
        <p className="text-gray-500 flex items-center justify-center gap-2 mb-6">
          <Mail size={16} /> {user?.email || "No email"}
        </p>

        <div className="bg-blue-50 rounded-xl p-4 text-left space-y-3">
          <div className="flex items-center gap-3">
            <Shield size={20} className="text-[#1565C0]" />
            <div>
              <p className="text-sm text-gray-500">Account Status</p>
              <p className="font-semibold text-green-600">Active ✅</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <User size={20} className="text-[#1565C0]" />
            <div>
              <p className="text-sm text-gray-500">Member Since</p>
              <p className="font-semibold text-gray-700">2025</p>
            </div>
          </div>
        </div>

        <p className="text-blue-600 font-semibold mt-6">
          🛡️ Stay Safe. You are protected with Rakshak.
        </p>
      </div>
    </div>
  );
};

export default ProfilePage;
