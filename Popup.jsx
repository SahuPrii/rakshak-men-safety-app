import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthProvider";
import { useNavigate } from "react-router-dom";
import { User, LogOut, ChevronDown } from "lucide-react";

const Popup = () => {
  const { user, setUser, setIsUserLogin } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
    setIsUserLogin(false);
    navigate("/");
  };

  return (
    <div className="relative pr-5">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-white text-[#1565C0] font-bold px-4 py-2 rounded-lg hover:bg-blue-50"
      >
        <User size={20} />
        {user?.name || "Profile"}
        <ChevronDown size={16} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 bg-white text-gray-800 rounded-lg shadow-lg w-44 z-50">
          <button
            onClick={() => { navigate("/me"); setOpen(false); }}
            className="w-full text-left px-4 py-3 hover:bg-blue-50 flex items-center gap-2"
          >
            <User size={16} /> My Profile
          </button>
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 hover:bg-red-50 text-red-500 flex items-center gap-2"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Popup;
