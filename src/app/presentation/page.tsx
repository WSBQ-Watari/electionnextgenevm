"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, ShieldCheck, Zap, LineChart, Fingerprint, Lock, CheckCircle, Presentation, Users, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";

// Define the slide content structure
interface SlideContent {
  title: string;
  subtitle: string;
  icon: any;
  content: React.ReactNode;
  theme: "indigo" | "blue" | "purple" | "emerald" | "pink" | "orange";
}

const slides: SlideContent[] = [
  {
    title: "Welcome to the Future",
    subtitle: "Vidhya Bharti Next-Gen EVM",
    icon: Presentation,
    theme: "indigo",
    content: (
      <div className="flex flex-col items-center justify-center text-center space-y-8">
        <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 leading-tight">
          Electronic Voting Machine
        </h2>
        <p className="text-2xl text-zinc-400 max-w-3xl leading-relaxed">
          The ultimate secure, highly aesthetic, and fully offline digital voting system built for modern student elections.
        </p>
      </div>
    )
  },
  {
    title: "The Old Way",
    subtitle: "Paper Ballots & Manual Counting",
    icon: XCircle,
    theme: "orange",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        <div className="bg-white/5 border border-red-500/20 p-8 rounded-3xl backdrop-blur-xl">
          <h3 className="text-2xl font-bold text-red-400 mb-4">Slow Process</h3>
          <p className="text-zinc-400 text-lg">Printing thousands of ballots and organizing manual booths takes days of preparation.</p>
        </div>
        <div className="bg-white/5 border border-orange-500/20 p-8 rounded-3xl backdrop-blur-xl">
          <h3 className="text-2xl font-bold text-orange-400 mb-4">Human Error</h3>
          <p className="text-zinc-400 text-lg">Manual counting is prone to mistakes, miscounts, and disputed results.</p>
        </div>
        <div className="bg-white/5 border border-yellow-500/20 p-8 rounded-3xl backdrop-blur-xl">
          <h3 className="text-2xl font-bold text-yellow-400 mb-4">Wasteful</h3>
          <p className="text-zinc-400 text-lg">Enormous amounts of paper wasted every single year for a one-day event.</p>
        </div>
      </div>
    )
  },
  {
    title: "The New Way",
    subtitle: "Digital, Fast, Eco-Friendly",
    icon: Zap,
    theme: "blue",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        <div className="bg-white/5 border border-blue-500/20 p-8 rounded-3xl backdrop-blur-xl">
          <h3 className="text-2xl font-bold text-blue-400 mb-4">Lightning Fast</h3>
          <p className="text-zinc-400 text-lg">Cast a vote in seconds. Results are tabulated instantly at the push of a button.</p>
        </div>
        <div className="bg-white/5 border border-cyan-500/20 p-8 rounded-3xl backdrop-blur-xl">
          <h3 className="text-2xl font-bold text-cyan-400 mb-4">100% Accurate</h3>
          <p className="text-zinc-400 text-lg">Digital counting eliminates human error completely. Zero invalid votes.</p>
        </div>
        <div className="bg-white/5 border border-emerald-500/20 p-8 rounded-3xl backdrop-blur-xl">
          <h3 className="text-2xl font-bold text-emerald-400 mb-4">Zero Waste</h3>
          <p className="text-zinc-400 text-lg">Completely paperless process saving resources and protecting the environment.</p>
        </div>
      </div>
    )
  },
  {
    title: "Security First",
    subtitle: "Bulletproof Offline Architecture",
    icon: ShieldCheck,
    theme: "emerald",
    content: (
      <div className="flex flex-col md:flex-row items-center gap-12 w-full max-w-6xl">
        <div className="flex-1 space-y-8">
          <div className="flex gap-6 items-center bg-black/40 p-6 rounded-2xl border border-white/10">
            <Lock className="w-12 h-12 text-emerald-400" />
            <div>
              <h4 className="text-xl font-bold text-white">Local Network Only</h4>
              <p className="text-zinc-400">The entire system runs strictly offline on a local intranet. No external internet access means zero risk of outside hacking.</p>
            </div>
          </div>
          <div className="flex gap-6 items-center bg-black/40 p-6 rounded-2xl border border-white/10">
            <CheckCircle className="w-12 h-12 text-emerald-400" />
            <div>
              <h4 className="text-xl font-bold text-white">Cryptographic Hashing</h4>
              <p className="text-zinc-400">Every vote generates a secure 64-bit cryptographic hash ensuring data integrity.</p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "Voter Authentication",
    subtitle: "Identity Verification Protocol",
    icon: Fingerprint,
    theme: "purple",
    content: (
      <div className="flex flex-col items-center justify-center text-center space-y-12 w-full max-w-4xl">
        <div className="w-32 h-32 bg-purple-500/20 rounded-full flex items-center justify-center border-4 border-purple-500/50 relative">
          <div className="absolute inset-0 border-4 border-purple-400/30 rounded-full animate-ping" />
          <Fingerprint className="w-16 h-16 text-purple-400" />
        </div>
        <div>
          <h3 className="text-3xl font-bold text-white mb-6">Strict Single-Vote Enforcement</h3>
          <p className="text-xl text-zinc-400 leading-relaxed">
            Students are authenticated via their unique Admission Number and Roll Number. The system actively blocks any attempt to double-vote instantly.
          </p>
        </div>
      </div>
    )
  },
  {
    title: "The Kiosk Experience",
    subtitle: "How to cast your vote",
    icon: Presentation, // fallback
    theme: "pink",
    content: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-pink-500/20 -translate-y-1/2 hidden md:block z-0" />
        
        <div className="bg-black border border-pink-500/30 p-8 rounded-3xl relative z-10 flex flex-col items-center text-center shadow-2xl">
          <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-black mb-6 border-4 border-black">1</div>
          <h3 className="text-xl font-bold text-white mb-4">Enter Details</h3>
          <p className="text-zinc-400">Type your unique Admission Number on the kiosk terminal.</p>
        </div>
        
        <div className="bg-black border border-pink-500/30 p-8 rounded-3xl relative z-10 flex flex-col items-center text-center shadow-2xl">
          <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-black mb-6 border-4 border-black">2</div>
          <h3 className="text-xl font-bold text-white mb-4">Verify Identity</h3>
          <p className="text-zinc-400">Confirm your Name, Roll Number, and Class on the screen.</p>
        </div>
        
        <div className="bg-black border border-pink-500/30 p-8 rounded-3xl relative z-10 flex flex-col items-center text-center shadow-2xl">
          <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-black mb-6 border-4 border-black">3</div>
          <h3 className="text-xl font-bold text-white mb-4">Select Logo</h3>
          <p className="text-zinc-400">Tap on your preferred candidate's logo to cast your vote instantly.</p>
        </div>
      </div>
    )
  },
  {
    title: "Live Spectator Analytics",
    subtitle: "Real-time Transparency",
    icon: LineChart,
    theme: "indigo",
    content: (
      <div className="flex flex-col items-center text-center max-w-4xl space-y-8">
        <LineChart className="w-32 h-32 text-indigo-400" />
        <p className="text-2xl text-zinc-300 leading-relaxed">
          The Spectator Dashboard broadcasts live demographic data (Boys vs. Girls turnout), vote counts, and candidate standings to the entire assembly hall in real-time, completely autonomously!
        </p>
      </div>
    )
  },
  {
    title: "Are you ready?",
    subtitle: "Let the Elections Begin",
    icon: Users,
    theme: "blue",
    content: (
      <div className="flex flex-col items-center text-center max-w-4xl space-y-12">
        <h2 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 drop-shadow-2xl">
          YOUR VOTE.<br />YOUR VOICE.
        </h2>
        <p className="text-2xl text-zinc-400 font-medium tracking-widest uppercase">
          Proceed to the Voting Kiosks
        </p>
      </div>
    )
  }
];

export default function PresentationPage() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) setCurrentSlide(prev => prev + 1);
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) setCurrentSlide(prev => prev - 1);
  }, [currentSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape') {
        router.push('/');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, router]);

  const slide = slides[currentSlide];
  const Icon = slide.icon || Presentation;

  // Theme color mapping for backgrounds
  const themeGradients = {
    indigo: "from-indigo-900/40 via-black to-purple-900/40",
    blue: "from-blue-900/40 via-black to-cyan-900/40",
    purple: "from-purple-900/40 via-black to-pink-900/40",
    emerald: "from-emerald-900/40 via-black to-teal-900/40",
    pink: "from-pink-900/40 via-black to-rose-900/40",
    orange: "from-orange-900/40 via-black to-red-900/40",
  };

  const activeGradient = themeGradients[slide.theme];

  return (
    <div className="fixed inset-0 bg-black flex flex-col font-sans overflow-hidden select-none">
      
      {/* Dynamic Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${activeGradient} transition-colors duration-1000 ease-in-out opacity-80`} />
      
      {/* Animated Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          key={`orb1-${currentSlide}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-white/5 blur-[120px]"
        />
        <motion.div 
          key={`orb2-${currentSlide}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-white/5 blur-[120px]"
        />
      </div>

      {/* Header Overlay */}
      <header className="absolute top-0 w-full p-8 flex justify-between items-start z-50 pointer-events-none">
        <div>
          <h1 className="text-xl font-bold text-white/50 tracking-widest uppercase">Vidhya Bharti</h1>
          <p className="text-sm text-white/30">Next-Gen EVM</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold text-white/50">{currentSlide + 1} / {slides.length}</p>
        </div>
      </header>

      {/* Main Slide Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative z-10 w-full h-full" onClick={nextSlide}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.95 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center w-full max-w-7xl"
          >
            {/* Slide Header */}
            <div className="flex flex-col items-center text-center mb-16">
              <div className={`p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md mb-8 shadow-2xl`}>
                <Icon className="w-16 h-16 text-white" />
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-4">{slide.title}</h1>
              <p className="text-2xl md:text-3xl text-white/60 font-medium">{slide.subtitle}</p>
            </div>

            {/* Slide Body */}
            {slide.content}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Navigation Overlay */}
      <footer className="absolute bottom-0 w-full p-8 flex justify-between items-center z-50">
        <button 
          onClick={(e) => { e.stopPropagation(); prevSlide(); }}
          disabled={currentSlide === 0}
          className="p-4 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:hover:bg-white/10 border border-white/20 rounded-full backdrop-blur-md text-white transition-all shadow-xl"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        
        {/* Progress Dots */}
        <div className="flex gap-3">
          {slides.map((_, i) => (
            <div 
              key={i} 
              onClick={(e) => { e.stopPropagation(); setCurrentSlide(i); }}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${i === currentSlide ? 'bg-white scale-150 shadow-[0_0_10px_rgba(255,255,255,0.8)]' : 'bg-white/20 hover:bg-white/50'}`}
            />
          ))}
        </div>

        <button 
          onClick={(e) => { e.stopPropagation(); nextSlide(); }}
          disabled={currentSlide === slides.length - 1}
          className="p-4 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:hover:bg-white/10 border border-white/20 rounded-full backdrop-blur-md text-white transition-all shadow-xl"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </footer>
      
      {/* Exit Instruction */}
      <div className="absolute top-8 right-1/2 translate-x-1/2 text-white/20 text-xs tracking-widest uppercase font-bold z-50">
        Press ESC to exit
      </div>
    </div>
  );
}
