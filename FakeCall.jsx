import React, { useState, useEffect, useRef, useContext } from "react";
import { PhoneCall, PhoneOff } from "lucide-react";
import { AuthContext } from "../context/AuthProvider";

const FakeCall = () => {
  const [incomingCall, setIncomingCall] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [callerName, setCallerName] = useState("Police Control Room");
  const { user } = useContext(AuthContext);

  // Generate ringtone via Web Audio API
  const audioCtxRef = useRef(null);

  const playRingtone = () => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    audioCtxRef.current = ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.value = 440;
    gain.gain.setValueAtTime(0.5, ctx.currentTime);
    osc.start();
    return osc;
  };

  const stopAudio = () => {
    audioCtxRef.current?.close();
  };

  const startFakeCall = () => {
    setTimeout(() => {
      setIncomingCall(true);
      playRingtone();
    }, 500);
  };

  const answerCall = () => {
    setAnswered(true);
    stopAudio();
  };

  const declineCall = () => {
    setIncomingCall(false);
    setAnswered(false);
    stopAudio();
  };

  useEffect(() => {
    return () => {
      setAnswered(false);
      stopAudio();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-sm text-center">
        <h2 className="text-2xl font-bold text-[#1565C0] mb-2">📞 Fake Emergency Call</h2>
        <p className="text-gray-500 text-sm mb-4">
          Use this to escape uncomfortable or dangerous situations. A fake call will appear on your screen.
        </p>

        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-600 block mb-1">Caller Name</label>
          <input
            type="text"
            value={callerName}
            onChange={(e) => setCallerName(e.target.value)}
            className="border w-full px-3 py-2 rounded-lg focus:outline-none focus:border-blue-400"
          />
        </div>

        <button
          onClick={startFakeCall}
          className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-md hover:scale-105 transition font-bold w-full"
        >
          📲 Start Fake Call (in 0.5s)
        </button>
      </div>

      {/* Incoming Call Screen */}
      {incomingCall && !answered && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-black bg-opacity-90 z-50">
          <div className="bg-gray-900 text-white flex flex-col items-center justify-between rounded-2xl p-8 w-80 gap-8 shadow-2xl">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-4xl mb-3 mx-auto">
                👮
              </div>
              <p className="text-xl font-bold">{callerName}</p>
              <p className="text-green-400 animate-pulse mt-1">Incoming call...</p>
            </div>

            <div className="flex gap-12">
              <div className="flex flex-col items-center gap-2">
                <button
                  onClick={declineCall}
                  className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600"
                >
                  <PhoneOff size={28} />
                </button>
                <span className="text-sm text-gray-300">Decline</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <button
                  onClick={answerCall}
                  className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 animate-bounce"
                >
                  <PhoneCall size={28} />
                </button>
                <span className="text-sm text-gray-300">Answer</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Answered Call Screen */}
      {answered && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-black bg-opacity-90 z-50">
          <div className="bg-gray-900 text-white flex flex-col items-center justify-between rounded-2xl p-8 w-80 gap-8 shadow-2xl">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-4xl mb-3 mx-auto">
                👮
              </div>
              <p className="text-xl font-bold">{callerName}</p>
              <p className="text-green-400 mt-1">00:01 ●</p>
            </div>
            <p className="text-gray-300 text-center text-sm">
              "Hello sir, this is the control room. We received your request. Stay calm, help is on the way."
            </p>
            <button
              onClick={declineCall}
              className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600"
            >
              <PhoneOff size={28} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FakeCall;
