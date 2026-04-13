import React, { useState, useRef } from "react";
import { AlertOctagon, XCircle } from "lucide-react";

const SirenPage = () => {
  const [isSirenOn, setIsSirenOn] = useState(false);

  // Using Web Audio API to generate siren sound — no file needed
  const audioCtxRef = useRef(null);
  const oscillatorRef = useRef(null);

  const startSiren = () => {
    setIsSirenOn(true);
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    audioCtxRef.current = ctx;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.type = "sawtooth";
    oscillator.frequency.setValueAtTime(800, ctx.currentTime);
    oscillator.frequency.setValueAtTime(400, ctx.currentTime + 0.5);
    oscillator.frequency.setValueAtTime(800, ctx.currentTime + 1);
    gainNode.gain.setValueAtTime(1, ctx.currentTime);
    oscillator.start();
    oscillatorRef.current = oscillator;
  };

  const stopSiren = () => {
    setIsSirenOn(false);
    oscillatorRef.current?.stop();
    audioCtxRef.current?.close();
  };

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen ${
        isSirenOn ? "bg-red-600 animate-pulse" : "bg-gray-100"
      } transition-all duration-500`}
    >
      <h1 className="text-3xl font-bold text-black mb-2">🚨 Emergency Siren 🚨</h1>
      <p className="text-gray-600 mb-8">Press to trigger a loud siren alarm in emergencies.</p>

      <button
        onClick={isSirenOn ? stopSiren : startSiren}
        className={`p-8 text-white rounded-full shadow-2xl flex flex-col items-center gap-2 transition-transform text-xl font-bold ${
          isSirenOn
            ? "bg-red-700 animate-bounce scale-110"
            : "bg-[#1565C0] hover:scale-110"
        }`}
      >
        {isSirenOn ? <XCircle size={48} /> : <AlertOctagon size={48} />}
        {isSirenOn ? "Stop Siren" : "Start Siren"}
      </button>

      {isSirenOn && (
        <p className="mt-8 text-white font-bold text-xl animate-pulse">
          🔴 SIREN ACTIVE — Tap to Stop
        </p>
      )}
    </div>
  );
};

export default SirenPage;
