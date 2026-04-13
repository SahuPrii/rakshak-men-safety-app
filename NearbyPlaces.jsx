import React, { useState } from "react";
import { MapPin, Search } from "lucide-react";

const NearbyPlaces = () => {
  const [location, setLocation] = useState(null);
  const [status, setStatus] = useState("");

  const getLocation = () => {
    setStatus("📍 Fetching your location...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation(pos.coords);
        setStatus("✅ Location found!");
      },
      () => setStatus("❌ Could not get location. Please allow access.")
    );
  };

  const openInMaps = (type) => {
    if (!location) {
      getLocation();
      return;
    }
    const queries = {
      police: "police+station",
      hospital: "hospital",
      legal: "legal+aid+office",
    };
    const url = `https://www.google.com/maps/search/${queries[type]}/@${location.latitude},${location.longitude},15z`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 bg-gray-50">
      <div className="bg-white shadow-lg rounded-xl p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold text-center text-[#1565C0] mb-2">
          📍 Find Help Nearby
        </h2>
        <p className="text-gray-500 text-center text-sm mb-6">
          Locate police stations, hospitals, and legal aid centers near you.
        </p>

        <button
          onClick={getLocation}
          className="w-full bg-[#1565C0] text-white py-3 rounded-lg font-bold mb-4 hover:bg-blue-700 flex items-center justify-center gap-2"
        >
          <MapPin size={20} /> Get My Location
        </button>

        {status && <p className="text-center text-sm text-gray-600 mb-4">{status}</p>}

        <div className="grid grid-cols-1 gap-3">
          <button
            onClick={() => openInMaps("police")}
            className="w-full bg-blue-50 border border-blue-300 text-blue-800 py-3 rounded-lg font-semibold hover:bg-blue-100 flex items-center gap-3 px-4"
          >
            🚔 Nearby Police Stations
          </button>
          <button
            onClick={() => openInMaps("hospital")}
            className="w-full bg-green-50 border border-green-300 text-green-800 py-3 rounded-lg font-semibold hover:bg-green-100 flex items-center gap-3 px-4"
          >
            🏥 Nearby Hospitals
          </button>
          <button
            onClick={() => openInMaps("legal")}
            className="w-full bg-yellow-50 border border-yellow-300 text-yellow-800 py-3 rounded-lg font-semibold hover:bg-yellow-100 flex items-center gap-3 px-4"
          >
            ⚖️ Nearby Legal Aid Centers
          </button>
        </div>
      </div>
    </div>
  );
};

export default NearbyPlaces;
