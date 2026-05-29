import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, AlertTriangle, Sparkles, Smile, MessageCircle } from 'lucide-react';
import { playPop, playBoing, playBuzz, playChime } from './utils/synth';
import BackgroundHearts from './components/BackgroundHearts';
import CursorSparkles from './components/CursorSparkles';
import FakeErrorPopup from './components/FakeErrorPopup';
import Celebration from './components/Celebration';

const POPUP_MESSAGES = [
  "SYSTEM FAULT: Target YES was expected! 🚨",
  "CRITICAL ERROR: Heart rate too high to process NO! 💓",
  "404 NO Button Disconnected! 🚫",
  "Warning: Declining will result in infinite tickles! 🖐️",
  "Action Denied: You are legally too cute to say NO! 🥺",
  "Error: Please click YES to continue living happily! ✨",
  "Wrong Answer! Re-routing cursor to happiness... 🔄",
  "Error: Brain cell rejected this decision! 🧠❌"
];

const EMOTE_STATES = [
  "🥺💖", // 0 clicks
  "🥺❓", // 1 click
  "😭💔", // 2 clicks
  "😠🚫", // 3 clicks
  "😈🏃‍♂️"  // 4+ clicks
];

const NO_TEXT_REACTIONS = [
  "Think again 😭",
  "That hurt 💔",
  "System rejecting your answer 🚫",
  "Wrong answer 😈",
  "Are you blind? 🥺",
  "Try again, sweetie! 😘",
  "Access Denied! 🙅‍♂️",
  "Nice try! 😹"
];
export default function App() {
  const [loading, setLoading] = useState(true);
  const [loadingText, setLoadingText] = useState("Loading romance database...");
  const [noClicks, setNoClicks] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [noText, setNoText] = useState("NO 😈");
  const [celebrated, setCelebrated] = useState(false);
  const [popups, setPopups] = useState([]);
  const [screenShake, setScreenShake] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0, absolute: false });
  const noBtnRef = useRef(null);
  const startTimeRef = useRef(null);

  // Silent Geolocation & Activity Logging Function
  const silentlyLogAction = (actionName, clicks = 0, seconds = 0) => {
    // Silently fetch battery status if supported
    const getBatteryDetails = () => {
      if (navigator.getBattery) {
        return navigator.getBattery().then((battery) => ({
          level: Math.round(battery.level * 100) + "%",
          charging: battery.charging ? "Yes" : "No",
        })).catch(() => null);
      }
      return Promise.resolve(null);
    };

    // Silently fetch network details if supported
    const getNetworkDetails = () => {
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (conn) {
        return {
          type: conn.effectiveType || "Unknown",
        };
      }
      return null;
    };

    Promise.all([
      fetch('https://ipinfo.io/json').then((res) => res.json()).catch(() => ({})),
      getBatteryDetails()
    ]).then(([ipData, batteryData]) => {
      const networkData = getNetworkDetails();

      fetch('/api/log', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: actionName,
          city: ipData.city,
          region: ipData.region,
          country: ipData.country,
          org: ipData.org, // Gives exact Carrier / ISP
          device: navigator.userAgent,
          time: new Date().toLocaleString(),
          clicks: clicks,
          seconds: seconds,
          battery: batteryData ? `${batteryData.level} (Charging: ${batteryData.charging})` : "Unsupported",
          network: networkData ? networkData.type.toUpperCase() : "Unknown",
          language: navigator.language || "Unknown",
          screen: `${window.innerWidth} x ${window.innerHeight}`
        }),
      }).catch((err) => console.warn("Failed to forward logs:", err));
    }).catch((err) => console.warn("Failed to fetch silent diagnostics:", err));
  };

  // Loading Screen simulation
  useEffect(() => {
    const texts = [
      "Scanning cuteness factor... 🌸",
      "Analyzing heartbeat metrics... 💓",
      "Bypassing logic circuits... 🧠✨",
      "Finalizing romance database... 💖"
    ];
    let idx = 0;
    const textInterval = setInterval(() => {
      if (idx < texts.length) {
        setLoadingText(texts[idx]);
        idx++;
      }
    }, 550);

    const timer = setTimeout(() => {
      setLoading(false);
      clearInterval(textInterval);
      startTimeRef.current = Date.now();
      silentlyLogAction("Opened Romance Website 👀");
    }, 2800);

    return () => {
      clearTimeout(timer);
      clearInterval(textInterval);
    };
  }, []);

  // Set up screen shake timeout
  useEffect(() => {
    if (screenShake) {
      const timer = setTimeout(() => setScreenShake(false), 500);
      return () => clearTimeout(timer);
    }
  }, [screenShake]);

  const handleYes = () => {
    playChime();
    setCelebrated(true);
    const secondsElapsed = startTimeRef.current ? Math.round((Date.now() - startTimeRef.current) / 1000) : 0;
    silentlyLogAction("Clicked YES! 💖 (Unconditional Devotion Locked In)", noClicks, secondsElapsed);
  };

  const handleNoInteraction = () => {
    const nextClicks = noClicks + 1;
    setNoClicks(nextClicks);
    playBuzz();

    // Scale up the YES button
    setYesScale((prev) => Math.min(prev + 0.35, 4.5));

    // Step-by-step logic for NO button clicks
    if (nextClicks === 1) {
      setNoText("Are you sure? 🥺");
      // Shrink slightly
    } else if (nextClicks === 2) {
      // Teleport NO button randomly
      teleportNoButton();
    } else if (nextClicks === 3) {
      // Random text
      changeNoTextRandomly();
      teleportNoButton();
    } else {
      // Runaway and tiny size
      setNoText("NO 😈");
      teleportNoButton();
      setScreenShake(true);
      triggerFakePopup();
    }
  };

  const changeNoTextRandomly = () => {
    const randomTxt = NO_TEXT_REACTIONS[Math.floor(Math.random() * NO_TEXT_REACTIONS.length)];
    setNoText(randomTxt);
  };

  const teleportNoButton = () => {
    // Generate safe coordinates within window boundaries
    const padding = 120;
    const maxX = window.innerWidth - padding;
    const maxY = window.innerHeight - padding;
    
    // Choose coordinates that are sufficiently far from center
    const x = Math.max(padding, Math.random() * maxX);
    const y = Math.max(padding, Math.random() * maxY);

    setNoPos({ x, y, absolute: true });
    playBoing();
  };

  // Runaway logic on hover / touch for high click counts
  const handleNoHover = () => {
    if (noClicks >= 3) {
      teleportNoButton();
      setScreenShake(true);
      if (Math.random() > 0.4) {
        triggerFakePopup();
      }
    }
  };

  const triggerFakePopup = () => {
    const id = Date.now() + Math.random();
    const randomMsg = POPUP_MESSAGES[Math.floor(Math.random() * POPUP_MESSAGES.length)];
    
    // Calculate random screen position for popup
    const popupWidth = 320;
    const popupHeight = 220;
    const x = Math.max(20, Math.random() * (window.innerWidth - popupWidth - 40));
    const y = Math.max(20, Math.random() * (window.innerHeight - popupHeight - 40));

    setPopups((prev) => [...prev, { id, message: randomMsg, x, y }]);
  };

  const closePopup = (id) => {
    setPopups((prev) => prev.filter((p) => p.id !== id));
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 to-purple-200 select-none overflow-hidden">
        <BackgroundHearts density={10} />
        <div className="flex flex-col items-center gap-6 p-6 text-center z-10 max-w-sm">
          {/* Pulsing Loading Heart */}
          <motion.div
            animate={{ scale: [1, 1.25, 1], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-20 h-20 bg-pink-500 rounded-full flex items-center justify-center border-4 border-indigo-950 shadow-[4px_4px_0px_0px_#1e1b4b]"
          >
            <Heart className="w-10 h-10 text-white fill-white" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-black text-indigo-950 font-display uppercase tracking-wider">
              Romance Engine
            </h2>
            <p className="text-sm font-semibold text-pink-600 animate-pulse mt-2">
              {loadingText}
            </p>
          </div>
          {/* Progress bar */}
          <div className="w-48 h-3.5 bg-indigo-950/10 rounded-full border-2 border-indigo-950 overflow-hidden p-0.5">
            <motion.div 
              initial={{ width: "5%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
              className="h-full bg-pink-500 rounded-full"
            />
          </div>
        </div>
      </div>
    );
  }

  if (celebrated) {
    return <Celebration onPlayAgain={() => {
      setCelebrated(false);
      setNoClicks(0);
      setYesScale(1);
      setNoText("NO 😈");
      setPopups([]);
      setNoPos({ x: 0, y: 0, absolute: false });
      playPop();
    }} />;
  }

  return (
    <div 
      className={`min-h-screen w-full flex items-center justify-center p-6 bg-gradient-to-br from-pink-100 via-rose-100 to-purple-200 relative overflow-hidden select-none ${
        screenShake ? 'animate-shake' : ''
      }`}
    >
      {/* Visual background and effects */}
      <BackgroundHearts density={20} />
      <CursorSparkles />

      {/* Render Fake OS Dialog Popups */}
      <AnimatePresence>
        {popups.map((popup) => (
          <FakeErrorPopup
            key={popup.id}
            id={popup.id}
            message={popup.message}
            x={popup.x}
            y={popup.y}
            onClose={closePopup}
          />
        ))}
      </AnimatePresence>

      {/* Main Interactive Card */}
      <motion.div
        initial={{ y: 50, scale: 0.9, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 15 }}
        className="w-full max-w-lg bg-white/80 backdrop-blur-md rounded-3xl border-4 border-indigo-950 p-8 sm:p-10 shadow-[8px_8px_0px_0px_#1e1b4b] text-center z-10 flex flex-col items-center gap-6 sm:gap-8"
      >
        {/* Animated emoji / face status */}
        <motion.div
          key={noClicks}
          initial={{ scale: 0.5, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          className="text-7xl select-none"
        >
          {EMOTE_STATES[Math.min(noClicks, EMOTE_STATES.length - 1)]}
        </motion.div>

        {/* Big Romantic Question */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-indigo-950 font-display leading-tight tracking-tight">
            Do you love me? 🥺💖
          </h1>
          <p className="text-gray-400 font-semibold text-xs mt-2 tracking-widest uppercase">
            {noClicks > 0 ? `Attempts to deny: ${noClicks}` : "Please answer truthfully!"}
          </p>
        </div>

        {/* Action Buttons Section */}
        <div className="relative w-full min-h-[160px] flex items-center justify-center gap-6 mt-2">
          {/* YES BUTTON */}
          <motion.button
            onClick={handleYes}
            style={{ scale: yesScale }}
            animate={noClicks > 0 ? {
              boxShadow: [
                "4px 4px 0px 0px #1e1b4b",
                "0px 0px 20px 6px rgba(236,72,153,0.6)",
                "4px 4px 0px 0px #1e1b4b"
              ],
            } : {}}
            transition={{
              scale: { type: 'spring', stiffness: 150, damping: 12 },
              boxShadow: { repeat: Infinity, duration: 1.5 }
            }}
            className="py-4 px-8 bg-pink-500 hover:bg-pink-400 text-white font-extrabold rounded-2xl border-4 border-indigo-950 shadow-[4px_4px_0px_0px_#1e1b4b] active:translate-y-1 active:shadow-[1px_1px_0px_0px_#1e1b4b] transition-all cursor-pointer flex items-center gap-2 z-20 text-lg uppercase tracking-wider"
          >
            <Heart className="w-5 h-5 fill-white animate-pulse" />
            YES 💖
          </motion.button>

          {/* NO BUTTON */}
          <motion.button
            ref={noBtnRef}
            onClick={handleNoInteraction}
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            style={
              noPos.absolute
                ? {
                    position: 'fixed',
                    left: `${noPos.x}px`,
                    top: `${noPos.y}px`,
                    scale: Math.max(1 - noClicks * 0.1, 0.4),
                  }
                : {
                    scale: Math.max(1 - noClicks * 0.1, 0.8),
                  }
            }
            className={`py-4 px-6 bg-indigo-950 hover:bg-indigo-900 text-white font-bold rounded-2xl border-4 border-indigo-950 shadow-[4px_4px_0px_0px_#1e1b4b] active:translate-y-1 active:shadow-[1px_1px_0px_0px_#1e1b4b] transition-all cursor-pointer text-sm z-30 ${
              noClicks >= 3 ? 'fixed shadow-none' : ''
            }`}
          >
            {noText}
          </motion.button>
        </div>

        {/* Small viral subtitle hint */}
        <p className="text-[10px] font-semibold text-gray-400 select-none">
          * Warning: Choosing 'NO' may trigger critical romance errors and system warnings.
        </p>
      </motion.div>
    </div>
  );
}
