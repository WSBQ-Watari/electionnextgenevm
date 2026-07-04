"use client";

import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { Activity, Users, CheckCircle, Radio, Crown, Lock, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import useSound from "use-sound";
import confetti from "canvas-confetti";
import { useRef } from "react";

const BoySVG = () => (
  <div className="relative w-full max-w-[200px] sm:max-w-[240px] aspect-square flex items-center justify-center">
    <style>{`
      @keyframes pop-bounce {
        0% { transform: scale(0.3); opacity: 0; }
        50% { transform: scale(1.1); }
        70% { transform: scale(0.95); }
        100% { transform: scale(1); opacity: 1; }
      }
      @keyframes audio-pulse {
        0% { transform: scale(0.9); opacity: 0.8; }
        100% { transform: scale(1.4); opacity: 0; }
      }
      @keyframes head-bob {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-4px) rotate(1deg); }
      }
      .avatar-pop {
        animation: pop-bounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
      }
      .head-bobbing {
        animation: head-bob 3s ease-in-out infinite;
        transform-origin: center 130px;
      }
      .soundwave-1 {
        animation: audio-pulse 1.8s infinite ease-out;
        transform-origin: 58px 98px;
      }
      .soundwave-2 {
        animation: audio-pulse 1.8s infinite ease-out;
        transform-origin: 142px 98px;
        animation-delay: 0.9s;
      }
    `}</style>
    <div className="avatar-pop w-full h-full relative flex items-center justify-center">
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_16px_32px_rgba(59,130,246,0.35)]">
        <defs>
          <radialGradient id="boyBgGrad" cx="50%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="60%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </radialGradient>
          <linearGradient id="capGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>
          <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FEE2E2" />
            <stop offset="100%" stopColor="#FCA5A5" />
          </linearGradient>
        </defs>

        {/* Glossy Backdrop Circle */}
        <circle cx="100" cy="100" r="90" fill="url(#boyBgGrad)" />
        <circle cx="100" cy="100" r="86" stroke="rgba(255,255,255,0.25)" strokeWidth="3" />
        
        {/* Shadow under character */}
        <ellipse cx="100" cy="170" rx="60" ry="12" fill="#000000" opacity="0.25" />

        {/* Animated Soundwaves from Headphones */}
        <circle cx="58" cy="98" r="18" stroke="#22D3EE" strokeWidth="2.5" fill="none" className="soundwave-1" />
        <circle cx="142" cy="98" r="18" stroke="#22D3EE" strokeWidth="2.5" fill="none" className="soundwave-2" />

        <g className="head-bobbing">
          {/* Shoulders / Hoodie */}
          <path d="M50 160 C50 135, 70 128, 100 128 C130 128, 150 135, 150 160 C150 180, 50 180, 50 160 Z" fill="#1E293B" />
          <path d="M75 128 L100 148 L125 128" fill="#334155" />
          
          {/* Head */}
          <circle cx="100" cy="95" r="38" fill="url(#skinGrad)" />

          {/* Ears */}
          <circle cx="58" cy="98" r="9" fill="#FCA5A5" />
          <circle cx="142" cy="98" r="9" fill="#FCA5A5" />

          {/* Hair peeking out */}
          <path d="M68 75 C60 85, 72 90, 75 80" fill="#451A03" />
          <path d="M132 75 C140 85, 128 90, 125 80" fill="#451A03" />
          <path d="M80 62 C78 68, 86 70, 88 65" fill="#451A03" />

          {/* Backwards Cap */}
          <path d="M62 68 C62 42, 138 42, 138 68 Z" fill="url(#capGrad)" />
          <path d="M50 68 C65 60, 135 60, 150 68 C155 71, 145 74, 100 74 C55 74, 45 71, 50 68 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="1.5" />
          <circle cx="100" cy="45" r="4.5" fill="#60A5FA" />

          {/* Big Cartoon Eyes */}
          <circle cx="86" cy="94" r="5" fill="#1E293B" />
          <circle cx="114" cy="94" r="5" fill="#1E293B" />
          <circle cx="88" cy="92" r="1.8" fill="#FFFFFF" />
          <circle cx="116" cy="92" r="1.8" fill="#FFFFFF" />

          {/* Eyebrows */}
          <path d="M78 86 Q86 82 92 86" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M108 86 Q114 82 122 86" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Happy Smile */}
          <path d="M90 110 Q100 120 110 110" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
          
          {/* Rosy Cheeks */}
          <circle cx="76" cy="102" r="6" fill="#EF4444" opacity="0.25" />
          <circle cx="124" cy="102" r="6" fill="#EF4444" opacity="0.25" />

          {/* Glowing Gaming Headphones */}
          <path d="M54 98 C54 62, 146 62, 146 98" stroke="#22D3EE" strokeWidth="6" fill="none" strokeLinecap="round" />
          <rect x="50" y="88" width="12" height="20" rx="4" fill="#06B6D4" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="138" y="88" width="12" height="20" rx="4" fill="#06B6D4" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  </div>
);

const GirlSVG = () => (
  <div className="relative w-full max-w-[200px] sm:max-w-[240px] aspect-square flex items-center justify-center">
    <style>{`
      @keyframes pop-bounce-girl {
        0% { transform: scale(0.3); opacity: 0; }
        50% { transform: scale(1.1); }
        70% { transform: scale(0.95); }
        100% { transform: scale(1); opacity: 1; }
      }
      @keyframes star-spin {
        0% { transform: rotate(0deg) scale(0.8); opacity: 0.6; }
        50% { transform: rotate(180deg) scale(1.2); opacity: 1; }
        100% { transform: rotate(360deg) scale(0.8); opacity: 0.6; }
      }
      @keyframes head-bob-girl {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-4px) rotate(-1deg); }
      }
      .avatar-pop-girl {
        animation: pop-bounce-girl 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
      }
      .head-bobbing-girl {
        animation: head-bob-girl 3s ease-in-out infinite;
        transform-origin: center 130px;
      }
      .magic-star-1 {
        animation: star-spin 3s infinite ease-in-out;
        transform-origin: 32px 42px;
      }
      .magic-star-2 {
        animation: star-spin 4s infinite ease-in-out;
        transform-origin: 168px 52px;
      }
    `}</style>
    <div className="avatar-pop-girl w-full h-full relative flex items-center justify-center">
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_16px_32px_rgba(236,72,153,0.35)]">
        <defs>
          <radialGradient id="girlBgGrad" cx="50%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#F472B6" />
            <stop offset="60%" stopColor="#DB2777" />
            <stop offset="100%" stopColor="#9D174D" />
          </radialGradient>
          <linearGradient id="skinGradGirl" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FEE2E2" />
            <stop offset="100%" stopColor="#FCA5A5" />
          </linearGradient>
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C2D12" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>
        </defs>

        {/* Glossy Backdrop Circle */}
        <circle cx="100" cy="100" r="90" fill="url(#girlBgGrad)" />
        <circle cx="100" cy="100" r="86" stroke="rgba(255,255,255,0.25)" strokeWidth="3" />
        
        {/* Shadow under character */}
        <ellipse cx="100" cy="170" rx="60" ry="12" fill="#000000" opacity="0.25" />

        {/* Floating Magic Stars in Background */}
        <path d="M32 32 L35 38 L41 39 L36 43 L38 49 L32 45 L26 49 L28 43 L23 39 L29 38 Z" fill="#FBBF24" className="magic-star-1" />
        <path d="M168 42 L171 48 L177 49 L172 53 L174 59 L168 55 L162 59 L164 53 L159 49 L165 48 Z" fill="#FBBF24" className="magic-star-2" />

        <g className="head-bobbing-girl">
          {/* Twin pigtails */}
          <circle cx="56" cy="130" r="16" fill="url(#hairGrad)" />
          <circle cx="144" cy="130" r="16" fill="url(#hairGrad)" />
          <path d="M52 138 C40 150, 48 165, 58 150" stroke="url(#hairGrad)" strokeWidth="6" strokeLinecap="round" />
          <path d="M148 138 C160 150, 152 165, 142 150" stroke="url(#hairGrad)" strokeWidth="6" strokeLinecap="round" />

          {/* Shoulders / Cute top */}
          <path d="M50 160 C50 135, 70 128, 100 128 C130 128, 150 135, 150 160 C150 180, 50 180, 50 160 Z" fill="#F472B6" />
          <path d="M80 128 C85 140, 115 140, 120 128" fill="url(#skinGradGirl)" />
          
          {/* Head */}
          <circle cx="100" cy="95" r="38" fill="url(#skinGradGirl)" />

          {/* Ears */}
          <circle cx="58" cy="98" r="9" fill="#FCA5A5" />
          <circle cx="142" cy="98" r="9" fill="#FCA5A5" />

          {/* Bangs / Hair Frame */}
          <path d="M62 90 C58 70, 75 52, 100 52 C125 52, 142 70, 138 90 C132 75, 125 65, 100 68 C75 65, 68 75, 62 90 Z" fill="url(#hairGrad)" />
          <path d="M62 85 C60 100, 68 118, 68 122" stroke="url(#hairGrad)" strokeWidth="8" strokeLinecap="round" />
          <path d="M138 85 C140 100, 132 118, 132 122" stroke="url(#hairGrad)" strokeWidth="8" strokeLinecap="round" />

          {/* Hair Bows */}
          <path d="M58 116 L68 122 L58 128 Z" fill="#FBBF24" />
          <path d="M142 116 L132 122 L142 128 Z" fill="#FBBF24" />

          {/* Cartoon Eyes */}
          <circle cx="86" cy="94" r="5" fill="#1E293B" />
          <circle cx="88" cy="92" r="1.8" fill="#FFFFFF" />
          <path d="M109 94 Q114 98 119 94" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />

          {/* Eyebrows */}
          <path d="M78 86 Q86 82 92 86" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M108 86 Q114 82 122 86" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* Smile */}
          <path d="M92 110 Q100 118 108 110" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          
          {/* Rosy Cheeks */}
          <circle cx="76" cy="102" r="6" fill="#F43F5E" opacity="0.3" />
          <circle cx="124" cy="102" r="6" fill="#F43F5E" opacity="0.3" />

          {/* Tiara/Halo */}
          <path d="M85 52 Q100 44 115 52" stroke="#FBBF24" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M100 40 L100 45" stroke="#FBBF24" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="100" cy="38" r="3" fill="#FBBF24" />
          <circle cx="83" cy="53" r="2.5" fill="#FBBF24" />
          <circle cx="117" cy="53" r="2.5" fill="#FBBF24" />
        </g>
      </svg>
    </div>
  </div>
);

export default function SpectatorPage() {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [pin, setPin] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [animatingTheme, setAnimatingTheme] = useState<'boy' | 'girl' | null>(null);
  const [currentTheme, setCurrentTheme] = useState<'neutral' | 'boy' | 'girl'>('neutral');
  const [countdown, setCountdown] = useState<number | null>(null);
  const prevStatusRef = useRef<string | null>(null);
  const hasShownCountdown = useRef<boolean>(false);
  const prevVotedRef = useRef<number>(0);
  const [playTicker] = useSound('https://actions.google.com/sounds/v1/cartoon/magic_chime.ogg', { volume: 0.4 });
  const [playBeep] = useSound('https://actions.google.com/sounds/v1/ui/button_click.ogg', { volume: 0.6 });
  const [playTsunami] = useSound('https://actions.google.com/sounds/v1/water/water_splash.ogg', { volume: 0.8 });

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  // Countdown timer effect
  useEffect(() => {
    if (countdown !== null && countdown > 0) {
      playBeep();
      const t = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(t);
    } else if (countdown === 0) {
      playTsunami();
      const nextTheme = prevStatusRef.current === 'boys_voting' ? 'boy' : 'girl';
      setAnimatingTheme(nextTheme);
      setTimeout(() => setAnimatingTheme(null), 1500);
      setCurrentTheme(nextTheme);
      setCountdown(null);
    }
  }, [countdown]);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/spectator?t=" + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        setData(json);
        
        // Detect phase transition for countdown
        if (prevStatusRef.current !== null && prevStatusRef.current !== json.status) {
          if (json.status === 'boys_voting' || json.status === 'girls_voting') {
            setCountdown(5);
            hasShownCountdown.current = true;
          } else {
             // Instant theme change if not a major phase
             let newTheme: 'neutral' | 'boy' | 'girl' = 'neutral';
             if (json.status === 'boys_voting') newTheme = 'boy';
             else if (json.status === 'girls_voting') newTheme = 'girl';
             else if (json.type === 'vb_council' && (json.status === 'pending' || json.status === 'setup_candidates')) newTheme = 'boy';
             setCurrentTheme(newTheme);
          }
        } else if (prevStatusRef.current === null) {
             // Initial load logic
             if (!hasShownCountdown.current && (json.status === 'boys_voting' || json.status === 'girls_voting')) {
                 setCountdown(5);
                 hasShownCountdown.current = true;
                 // Trick it into thinking it just transitioned
                 prevStatusRef.current = json.status === 'boys_voting' ? 'pending' : 'boys_voting';
             } else {
                 let newTheme: 'neutral' | 'boy' | 'girl' = 'neutral';
                 if (json.status === 'boys_voting') newTheme = 'boy';
                 else if (json.status === 'girls_voting') newTheme = 'girl';
                 else if (json.type === 'vb_council' && (json.status === 'pending' || json.status === 'setup_candidates')) newTheme = 'boy';
                 setCurrentTheme(newTheme);
             }
        }
        prevStatusRef.current = json.status;
        
        // Handle new vote effects
        if (prevVotedRef.current !== 0 && json.stats.totalVoted > prevVotedRef.current) {
          playTicker();
          confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.9 },
            colors: json.status === 'girls_voting' ? ['#ec4899', '#fbcfe8'] : ['#3b82f6', '#bfdbfe']
          });
        }
        prevVotedRef.current = json.stats.totalVoted;
      } else {
        setData(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">Loading Live Stats...</div>;

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white p-8 relative overflow-hidden">
        {/* Ambient floating orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] animate-pulse" />
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 30 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }} 
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.5)] max-w-sm w-full text-center relative overflow-hidden z-10"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500" />
          
          <div className="flex justify-center mb-6 mt-4">
            <motion.div 
              whileHover={{ scale: 1.08, rotate: -5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="w-20 h-20 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shadow-lg cursor-pointer"
            >
              <Lock className="w-10 h-10 text-blue-300" />
            </motion.div>
          </div>

          <h2 className="text-2xl font-black text-white mb-2 tracking-tight">Broadcast Secured</h2>
          <p className="text-blue-200/50 text-center mb-8 text-sm font-medium tracking-wide">Enter access PIN to unlock the live feed</p>

          <form onSubmit={(e) => {
            e.preventDefault();
            if (pin === "031212") {
              setIsAuthorized(true);
            } else {
              alert("Incorrect PIN");
              setPin("");
            }
          }}>
            <input 
              type="password" 
              autoFocus
              value={pin}
              onChange={e => setPin(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-4 py-4 text-center text-2xl text-white tracking-[0.5em] font-mono focus:outline-none focus:border-blue-500 transition mb-6 backdrop-blur-md"
              placeholder="••••••"
            />
            <motion.button 
              type="submit" 
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 11 }}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 rounded-2xl cursor-pointer shadow-lg transition-colors"
            >
              Unlock Feed
            </motion.button>
          </form>
        </motion.div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white p-8">
        <Activity className="w-16 h-16 text-zinc-600 mb-4" />
        <h1 className="text-3xl font-bold text-zinc-400">No Active Election</h1>
        <p className="text-zinc-500 mt-2">Waiting for the IT Admin to initialize the election.</p>
      </div>
    );
  }

  const { stats, status, tickerEvents, candidateStats, voteLogs } = data;

  const filteredLogs = (voteLogs || []).filter((log: any) => {
    const s = searchTerm.toLowerCase();
    return (
      log.voterName.toLowerCase().includes(s) ||
      log.className.toLowerCase().includes(s) ||
      log.candidateName.toLowerCase().includes(s) ||
      log.receiptHash.toLowerCase().includes(s)
    );
  });

  const totalPending = stats.totalEligible - stats.totalVoted;
  const pieData = [
    { name: "Voted", value: stats.totalVoted, color: "#10b981" },
    { name: "Pending", value: totalPending, color: "#3f3f46" },
  ];

  let barData = [
    { name: "Boys", Voted: stats.boysVoted, Pending: stats.totalBoys - stats.boysVoted },
    { name: "Girls", Voted: stats.girlsVoted, Pending: stats.totalGirls - stats.girlsVoted },
  ];

  if (status === 'boys_voting' || (data.type === 'vb_council' && (status === 'pending' || status === 'setup_candidates'))) {
    barData = [{ name: "Boys", Voted: stats.boysVoted, Pending: stats.totalBoys - stats.boysVoted }];
  } else if (status === 'girls_voting') {
    barData = [{ name: "Girls", Voted: stats.girlsVoted, Pending: stats.totalGirls - stats.girlsVoted }];
  }

  const turnoutPercentage = stats.totalEligible > 0 ? ((stats.totalVoted / stats.totalEligible) * 100).toFixed(1) : "0.0";

  // Filter candidate stats based on current phase
  let filteredCandidates = candidateStats || [];
  if (status === 'boys_voting' || (data.type === 'vb_council' && (status === 'pending' || status === 'setup_candidates'))) {
    filteredCandidates = filteredCandidates.filter((c: any) => c.gender === 'boy');
  } else if (status === 'girls_voting') {
    filteredCandidates = filteredCandidates.filter((c: any) => c.gender === 'girl');
  }
  
  // Sort dynamically by votes
  filteredCandidates.sort((a: any, b: any) => b.votes - a.votes);

  const themeBg = currentTheme === 'girl' ? 'bg-rose-950' : currentTheme === 'boy' ? 'bg-cyan-950' : 'bg-zinc-950';
  const themeAccent = currentTheme === 'girl' ? 'text-pink-500' : currentTheme === 'boy' ? 'text-blue-500' : 'text-zinc-500';

  return (
    <div className={`min-h-screen ${themeBg} flex flex-col font-sans transition-colors duration-1000 relative overflow-hidden`}>
      {/* Dynamic Floating Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -50, 40, 0],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className={`absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[130px] opacity-25 ${currentTheme === 'girl' ? 'bg-pink-600' : currentTheme === 'boy' ? 'bg-blue-600' : 'bg-green-600'}`} 
        />
        <motion.div 
          animate={{
            x: [0, -30, 45, 0],
            y: [0, 40, -40, 0],
            scale: [1, 0.9, 1.1, 1]
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className={`absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full blur-[130px] opacity-25 ${currentTheme === 'girl' ? 'bg-rose-600' : currentTheme === 'boy' ? 'bg-cyan-600' : 'bg-emerald-600'}`} 
        />
      </div>
      
      {/* Fullscreen Countdown Overlay */}
      <AnimatePresence>
        {countdown !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black/80 backdrop-blur-md"
          >
            <h2 className="text-4xl font-bold text-white mb-8 tracking-widest uppercase">
              {prevStatusRef.current === 'boys_voting' ? 'Boys' : 'Girls'} Phase Commencing
            </h2>
            <motion.div
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className={`text-[15rem] font-black ${prevStatusRef.current === 'boys_voting' ? 'text-blue-500' : 'text-pink-500'}`}
            >
              {countdown}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tsunami Wave Animation */}
      <AnimatePresence>
        {animatingTheme && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center bg-black/60 backdrop-blur-md overflow-hidden"
          >
            {/* Character Animation */}
            <motion.div
              initial={{ scale: 0.4, opacity: 0, y: 50 }}
              animate={{
                scale: [0.4, 1.1, 1, 3],
                y: [50, 0, 0, -50],
                opacity: [0, 1, 1, 0]
              }}
              transition={{ duration: 1.4, times: [0, 0.25, 0.75, 1], ease: "easeInOut" }}
              className="relative z-10"
            >
              {animatingTheme === 'girl' ? <GirlSVG /> : <BoySVG />}
            </motion.div>

            {/* Tsunami Wave Animation */}
            <motion.div
              initial={{ top: "100vh" }}
              animate={{ top: "-50vh" }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="absolute left-0 w-[100vw] h-[200vh] z-0"
            >
              <svg viewBox="0 0 1440 320" className="w-[100vw] h-[15vh] preserve-3d" preserveAspectRatio="none">
                <path fill={animatingTheme === 'girl' ? '#EC4899' : '#3B82F6'} d="M0,128L80,138.7C160,149,320,171,480,165.3C640,160,800,128,960,122.7C1120,117,1280,139,1360,149.3L1440,160L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
              </svg>
              <div className={`w-full h-full relative ${animatingTheme === 'girl' ? 'bg-pink-500' : 'bg-blue-500'}`} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Header */}
      <header className="bg-zinc-900/40 backdrop-blur-xl border-b border-white/10 p-6 flex justify-between items-center shadow-lg z-10 relative shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
            <Radio className={`w-6 h-6 ${themeAccent} animate-pulse`} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-wide">LIVE: Vidhya Bharti Election</h1>
            <p className="text-sm text-zinc-400 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${currentTheme === 'girl' ? 'bg-pink-500' : currentTheme === 'boy' ? 'bg-blue-500' : 'bg-green-500'} animate-pulse`} />
              Broadcast Status: <span className="uppercase text-white font-bold">{status.replace('_', ' ')}</span>
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-4xl font-black text-white">
            <CountUp end={parseFloat(turnoutPercentage)} decimals={1} duration={2} />%
          </p>
          <p className="text-sm text-zinc-400 uppercase tracking-widest font-semibold">Total Turnout</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8 flex flex-col lg:flex-row gap-8 overflow-hidden">
        
        {/* Left Column: Stats & Standings */}
        <div className="flex-1 flex flex-col gap-8 overflow-y-auto pr-2">
          {/* Top Row: 3 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Key Metrics & Ticker */}
          <div className="space-y-8 flex flex-col">
            <motion.div whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2 }} initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex-1 relative z-10 transition-transform">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-zinc-400" /> Turnout Overview
              </h2>
              <div className="space-y-6">
                <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                  <p className="text-zinc-500 text-sm font-medium mb-1">Total Eligible Voters</p>
                  <div className="flex items-end justify-between mt-1">
                    <p className="text-3xl font-bold text-white"><CountUp end={stats.totalEligible} duration={2} /></p>
                    <div className="flex gap-2 text-xs font-bold uppercase">
                      <span className="text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-1 rounded-lg">Boys: {stats.totalBoys}</span>
                      <span className="text-pink-400 bg-pink-500/10 border border-pink-500/20 px-2 py-1 rounded-lg">Girls: {stats.totalGirls}</span>
                    </div>
                  </div>
                </div>
                <div className="bg-emerald-950/30 border border-emerald-900/50 p-4 rounded-2xl">
                  <p className="text-emerald-500/70 text-sm font-medium mb-1">Total Votes Cast</p>
                  <div className="flex items-end justify-between mt-1">
                    <p className="text-3xl font-bold text-emerald-400 flex items-center gap-2">
                      <CountUp end={stats.totalVoted} duration={2} /> <CheckCircle className="w-6 h-6" />
                    </p>
                    <div className="flex gap-2 text-xs font-bold uppercase">
                      <span className="text-blue-400 bg-blue-500/20 border border-blue-500/30 px-2 py-1 rounded-lg">Boys: {stats.boysVoted}</span>
                      <span className="text-pink-400 bg-pink-500/20 border border-pink-500/30 px-2 py-1 rounded-lg">Girls: {stats.girlsVoted}</span>
                    </div>
                  </div>
                </div>
                <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                  <p className="text-zinc-500 text-sm font-medium mb-1">Pending Voters</p>
                  <div className="flex items-end justify-between mt-1">
                    <p className="text-3xl font-bold text-zinc-400"><CountUp end={totalPending} duration={2} /></p>
                    <div className="flex gap-2 text-xs font-bold uppercase opacity-60">
                      <span className="text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-1 rounded-lg">Boys: {stats.totalBoys - stats.boysVoted}</span>
                      <span className="text-pink-400 bg-pink-500/10 border border-pink-500/20 px-2 py-1 rounded-lg">Girls: {stats.totalGirls - stats.girlsVoted}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Middle Column: Pie Chart */}
          <motion.div whileHover={{ scale: 1.02, rotateX: 2, rotateY: 2 }} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col relative z-10 transition-transform">
            <h2 className="text-xl font-bold text-white mb-4 text-center">Voting Progress</h2>
            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={100}
                    outerRadius={140}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '12px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-8 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-emerald-500" />
                <span className="text-zinc-300 font-medium">Voted</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-zinc-700" />
                <span className="text-zinc-300 font-medium">Pending</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bar Chart */}
          <motion.div whileHover={{ scale: 1.02, rotateX: -2, rotateY: -2 }} initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col relative z-10 transition-transform">
            <h2 className="text-xl font-bold text-white mb-4 text-center">Demographic Turnout</h2>
            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                  <XAxis dataKey="name" stroke="#71717a" />
                  <YAxis stroke="#71717a" />
                  <RechartsTooltip 
                    cursor={{ fill: '#27272a' }}
                    contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '12px', color: '#fff' }}
                  />
                  <Bar dataKey="Voted" stackId="a" fill="#3b82f6" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="Pending" stackId="a" fill="#3f3f46" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-8 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-blue-500" />
                <span className="text-zinc-300 font-medium">Boys/Girls Voted</span>
              </div>
            </div>
          </motion.div>
          </div>

          {/* Bottom Row: Candidate Leaderboard */}
          {filteredCandidates && filteredCandidates.length > 0 && (
            <motion.div whileHover={{ scale: 1.01, rotateX: 2 }} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col relative z-10 transition-transform">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Users className="w-6 h-6 text-purple-400" /> Live Candidate Standings
              </h2>
              <div className="flex gap-6 overflow-x-auto pb-4 snap-x">
                {filteredCandidates.map((c: any, index: number) => {
                  const isWinner = index === 0 && c.votes > 0;
                  return (
                    <motion.div layout key={c.name} className={`flex-shrink-0 w-64 snap-center relative p-6 rounded-2xl border ${c.gender === 'boy' ? 'bg-blue-950/40 border-blue-900/50' : 'bg-pink-950/40 border-pink-900/50'} shadow-lg flex flex-col items-center justify-between min-h-[250px]`}>
                      {isWinner && (
                        <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute -top-6">
                          <Crown className="w-12 h-12 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]" />
                        </motion.div>
                      )}
                      <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-white/20 shadow-xl bg-black/50">
                        <img src={c.logoDataUrl} alt={c.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="text-center w-full pt-4">
                        <p className="text-zinc-400 font-bold uppercase tracking-widest text-sm mb-4 truncate">{c.name}</p>
                        <div className="w-full bg-black/50 rounded-xl py-3 border border-white/10">
                          <p className="text-3xl font-black text-white"><CountUp end={c.votes} preserveValue /> <span className="text-sm text-zinc-500 font-medium">VOTES</span></p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>

        {/* Right Column: Live Voting Ledger */}
        <div className="w-full lg:w-[420px] flex flex-col bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative z-10 overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-400 animate-pulse" /> Live Vote Ledger
              </h2>
              <p className="text-xs text-zinc-400">Real-time audit of cast votes</p>
            </div>
            <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold font-mono">
              {stats.totalVoted} Cast
            </span>
          </div>

          {/* Search box */}
          <div className="mb-4 relative">
            <input
              type="text"
              placeholder="Search name, class, candidate, hash..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-950/60 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition"
            />
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

          {/* Scrollable list */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin scrollbar-thumb-zinc-800">
            <AnimatePresence initial={false}>
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log: any) => {
                  const borderAccent = log.gender === 'girl' ? 'border-l-pink-500' : 'border-l-blue-500';
                  const bgAccent = log.gender === 'girl' ? 'bg-pink-950/10 hover:bg-pink-950/20' : 'bg-blue-950/10 hover:bg-blue-950/20';
                  
                  return (
                    <motion.div
                      key={log.receiptHash}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`border-l-4 ${borderAccent} ${bgAccent} border border-white/5 p-4 rounded-2xl flex flex-col gap-2 transition`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-white font-bold text-sm tracking-wide">{log.voterName}</h4>
                          <p className="text-xs text-zinc-400">Class: {log.className}</p>
                        </div>
                        <span className="text-[10px] text-zinc-500 font-mono bg-zinc-900 border border-white/10 px-2 py-0.5 rounded">
                          #{log.receiptHash}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs mt-1 border-t border-white/5 pt-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-zinc-500">Voted for:</span>
                          <span className="font-semibold text-white bg-white/5 px-2 py-0.5 rounded">
                            {log.candidateName}
                          </span>
                        </div>
                        <span className="text-[10px] text-zinc-500">
                          {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </span>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="text-center py-12 text-zinc-500 text-sm">
                  No matching votes found.
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </main>

      {/* News Ticker */}
      <footer className="bg-black/60 backdrop-blur-xl border-t border-white/10 p-3 overflow-hidden relative z-10">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10" />
        <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite] flex gap-12">
          {tickerEvents.length > 0 ? tickerEvents.map((ev: string, i: number) => (
            <span key={i} className="text-white font-medium text-lg flex items-center gap-2 tracking-wide">
              <span className={`w-3 h-3 rounded-full ${currentTheme === 'girl' ? 'bg-pink-500' : currentTheme === 'boy' ? 'bg-blue-500' : 'bg-green-500'} animate-pulse`} /> {ev}
            </span>
          )) : (
            <span className="text-zinc-500 font-medium text-lg">Waiting for votes to be cast...</span>
          )}
          {/* Duplicate for seamless looping */}
           {tickerEvents.length > 0 && tickerEvents.map((ev: string, i: number) => (
            <span key={`dup-${i}`} className="text-white font-medium text-lg flex items-center gap-2 tracking-wide">
              <span className={`w-3 h-3 rounded-full ${currentTheme === 'girl' ? 'bg-pink-500' : currentTheme === 'boy' ? 'bg-blue-500' : 'bg-green-500'} animate-pulse`} /> {ev}
            </span>
          ))}
        </div>
      </footer>

      {/* Custom CSS for Marquee */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}} />

    </div>
  );
}
