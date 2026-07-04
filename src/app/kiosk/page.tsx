"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Fingerprint, Lock, ShieldCheck } from "lucide-react";
import useSound from "use-sound";
import confetti from "canvas-confetti";

type ElectionType = 'vb_council' | 'normal';
type ElectionStatus = 'pending' | 'setup_candidates' | 'boys_voting' | 'girls_voting' | 'voting_active' | 'completed';

interface Candidate {
  id: string;
  name: string;
  partyName: string;
  slogan: string;
  logoDataUrl: string;
  gender?: 'boy' | 'girl';
}

interface Election {
  name: string;
  type: ElectionType;
  year: number;
  status: ElectionStatus;
  candidates: Candidate[];
}

export default function KioskPage() {
  const [election, setElection] = useState<Election | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [step, setStep] = useState<"startup_message" | "auth" | "confirm" | "vote" | "success">("auth");
  const [admissionNo, setAdmissionNo] = useState("");
  const [student, setStudent] = useState<any>(null);
  const [receiptHash, setReceiptHash] = useState("");
  
  const [startupCountdown, setStartupCountdown] = useState<number | null>(null);
  const [startupMessage, setStartupMessage] = useState("");

  useEffect(() => {
    fetchElection();
    const interval = setInterval(fetchElection, 5000);
    
    // Check for startup sequence
    const params = new URLSearchParams(window.location.search);
    const startup = params.get('startup');
    if (startup) {
      setStartupCountdown(5);
      setStartupMessage(startup === 'boys_voting' ? 'STARTING BOYS VOTING...' : 'STARTING GIRLS VOTING...');
      setStep("startup_message");
    }
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (startupCountdown !== null && startupCountdown > 0) {
      playBeep();
      const t = setTimeout(() => setStartupCountdown(startupCountdown - 1), 1000);
      return () => clearTimeout(t);
    } else if (startupCountdown === 0) {
      playSuccess();
      setStartupCountdown(null);
      // Countdown finished, show message for 3 seconds then go to auth
      setTimeout(() => {
         setStep("auth");
         window.history.replaceState({}, document.title, "/kiosk"); // remove query params
      }, 3000);
    }
  }, [startupCountdown]);

  const fetchElection = async () => {
    try {
      const res = await fetch("/api/election");
      const data = await res.json();
      setElection(data.election);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const [playClick] = useSound('https://actions.google.com/sounds/v1/ui/button_click.ogg', { volume: 0.5 });
  const [playSuccessSfx] = useSound('https://actions.google.com/sounds/v1/cartoon/magic_chime.ogg', { volume: 0.7 });

  const playBeep = () => {
    playClick();
  };

  const playSuccess = () => {
    playSuccessSfx();
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#3b82f6', '#ec4899', '#a855f7', '#ffffff']
    });
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/kiosk/verify", {
        method: "POST",
        body: JSON.stringify({ admissionNo })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      setStudent(data.student);
      playBeep();
      setStep("confirm");
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleConfirm = () => {
    playBeep();
    setStep("vote");
    
    setTimeout(() => {
      if (step === "vote") resetKiosk();
    }, 60000); // Extended timeout to 60s
  };

  const handleVote = async (candidateId: string) => {
    playSuccess();
    
    try {
      const res = await fetch("/api/kiosk/vote", {
        method: "POST",
        body: JSON.stringify({
          admissionNo: student.admissionNo,
          candidateId,
          gender: student.gender || 'unknown'
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setReceiptHash(data.receiptHash);
      setStep("success");

      setTimeout(() => {
        resetKiosk();
      }, 2000);
    } catch (err: any) {
      alert("Error casting vote: " + err.message);
      resetKiosk();
    }
  };

  const resetKiosk = () => {
    setStep("auth");
    setAdmissionNo("");
    setStudent(null);
    setReceiptHash("");
    setError("");
  };

  if (loading) return <div className="h-screen bg-black" />;

  const isVotingActive = election && ['boys_voting', 'girls_voting', 'voting_active'].includes(election.status);
  
  if (!isVotingActive) {
    return (
      <div className="h-screen w-full bg-zinc-950 flex flex-col items-center justify-center text-white">
        <Lock className="w-16 h-16 text-red-500 mb-4" />
        <h1 className="text-3xl font-bold">Kiosk Closed</h1>
        <p className="text-zinc-400 mt-2">Voting is not currently active.</p>
      </div>
    );
  }

  const isBoys = election.status === 'boys_voting';
  const isGirls = election.status === 'girls_voting';
  
  let themeColors = "from-zinc-900 via-zinc-950 to-zinc-900";
  let buttonColor = "bg-zinc-700 hover:bg-zinc-600";
  let iconColor = "text-zinc-400";

  if (election.type === 'vb_council') {
    themeColors = isBoys ? "from-blue-900 via-zinc-950 to-blue-950" : "from-pink-900 via-zinc-950 to-pink-950";
    buttonColor = isBoys ? "bg-blue-600 hover:bg-blue-700" : "bg-pink-600 hover:bg-pink-700";
    iconColor = isBoys ? "text-blue-400" : "text-pink-400";
  } else {
    themeColors = "from-purple-900 via-zinc-950 to-indigo-950";
    buttonColor = "bg-indigo-600 hover:bg-indigo-700";
    iconColor = "text-indigo-400";
  }

  // Filter candidates based on election type and phase
  let displayedCandidates = election.candidates;
  if (election.type === 'vb_council') {
    displayedCandidates = election.candidates.filter(c => c.gender === (isBoys ? 'boy' : 'girl'));
  }

  return (
    <div className={`fixed inset-0 z-50 bg-gradient-to-br ${themeColors} flex flex-col items-center justify-center p-4 overflow-hidden`}>
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className={`absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[120px] animate-pulse ${isBoys ? 'bg-blue-500/20' : 'bg-pink-500/20'}`} />
        <div className={`absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full blur-[120px] animate-pulse ${isBoys ? 'bg-cyan-500/20' : 'bg-rose-500/20'}`} style={{ animationDelay: "2s" }} />
      </div>

      {/* Top Bar for Election Info */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center bg-black/20 backdrop-blur-sm border-b border-white/5">
        <h1 className="text-white font-black tracking-widest text-xl uppercase opacity-80 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6" /> {election.name.replace(/_/g, ' ')}
        </h1>
        {election.type === 'vb_council' && (
          <span className={`px-4 py-1 rounded-full font-bold text-sm ${isBoys ? 'bg-blue-500/20 text-blue-300' : 'bg-pink-500/20 text-pink-300'}`}>
            {isBoys ? 'BOYS PHASE' : 'GIRLS PHASE'}
          </span>
        )}
      </div>

      <AnimatePresence mode="wait">
        
        {step === "startup_message" && (
          <motion.div 
            key="startup"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="w-full max-w-4xl text-center relative z-10 flex flex-col items-center justify-center min-h-[50vh]"
          >
             {startupCountdown !== null && startupCountdown > 0 ? (
               <motion.h1 
                  key={startupCountdown}
                  initial={{ scale: 2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="text-[15rem] font-black text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.3)]"
               >
                 {startupCountdown}
               </motion.h1>
             ) : (
               <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`text-6xl md:text-8xl font-black ${isBoys ? 'text-blue-400 drop-shadow-[0_0_40px_rgba(96,165,250,0.5)]' : 'text-pink-400 drop-shadow-[0_0_40px_rgba(244,114,182,0.5)]'} uppercase tracking-widest`}
               >
                 {startupMessage}
               </motion.h1>
             )}
          </motion.div>
        )}

        {step === "auth" && (
          <motion.div 
            key="auth"
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -30 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="w-full max-w-md bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative z-10 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
            <div className="flex justify-center mb-6">
              <Fingerprint className={`w-16 h-16 ${iconColor}`} />
            </div>
            <h2 className="text-2xl font-bold text-center text-white mb-2">Voter Identification</h2>
            <p className="text-center text-zinc-400 mb-8">Please enter your Admission Number to proceed.</p>

            <form onSubmit={handleVerify} className="space-y-6">
              <input
                type="text"
                autoFocus
                value={admissionNo}
                onChange={e => setAdmissionNo(e.target.value)}
                placeholder="Admission No."
                className="w-full bg-black/40 border-2 border-white/10 rounded-2xl px-4 py-4 text-center text-2xl text-white font-mono focus:outline-none focus:border-white/40 transition backdrop-blur-md"
              />
              {error && <p className="text-red-400 text-center font-medium">{error}</p>}
              <motion.button 
                type="submit" 
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 11 }}
                className={`w-full py-4 rounded-2xl text-white font-bold text-lg cursor-pointer transition-colors shadow-[0_4px_20px_rgba(0,0,0,0.25)] ${buttonColor}`}
              >
                Verify Identity
              </motion.button>
            </form>
          </motion.div>
        )}

        {step === "confirm" && student && (
          <motion.div 
            key="confirm"
            initial={{ opacity: 0, scale: 0.95, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: -50 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="w-full max-w-xl bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative z-10 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
            <h2 className="text-3xl font-black text-center text-white mb-8">Confirm Your Details</h2>
            
            <div className="space-y-4 mb-8 bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="grid grid-cols-2 gap-4 text-lg">
                <span className="text-zinc-500 text-right">Name:</span>
                <span className="text-white font-bold">{student.name}</span>
                
                <span className="text-zinc-500 text-right">Admission No:</span>
                <span className="text-white font-bold">{student.admissionNo}</span>

                {student.rollNo && (
                  <>
                    <span className="text-zinc-500 text-right">Roll No:</span>
                    <span className="text-white font-bold">{student.rollNo}</span>
                  </>
                )}
                
                <span className="text-zinc-500 text-right">Class:</span>
                <span className="text-white font-bold">{student.className}</span>
                
                <span className="text-zinc-500 text-right">Father's Name:</span>
                <span className="text-white font-bold">{student.fatherName}</span>
              </div>
            </div>

            <div className="flex gap-4">
              <motion.button 
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 11 }}
                onClick={resetKiosk} 
                className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-2xl font-bold cursor-pointer transition-colors backdrop-blur-md"
              >
                Incorrect (Cancel)
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 11 }}
                onClick={handleConfirm} 
                className={`flex-1 py-4 text-white rounded-2xl font-bold cursor-pointer transition-colors shadow-lg ${buttonColor}`}
              >
                Confirm & Proceed
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === "vote" && (
          <motion.div 
            key="vote"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 180, damping: 12 }}
            className="w-full max-w-6xl mx-auto relative z-10"
          >
            <h2 className="text-4xl font-black text-center text-white mb-12">Cast Your Vote</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayedCandidates.map(candidate => (
                <motion.div 
                  key={candidate.id} 
                  whileHover={{ scale: 1.04, y: -6, rotateX: 3, rotateY: -3 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 350, damping: 11 }}
                  className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 hover:border-white/30 rounded-[2.5rem] p-6 flex flex-col items-center group transition duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
                >
                  <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-white/15 group-hover:scale-105 transition duration-300 shadow-xl">
                    <img src={candidate.logoDataUrl} alt={candidate.name} className="w-full h-full object-cover bg-black/50" />
                  </div>
                  <h3 className="text-2xl font-black text-white text-center mb-6 truncate max-w-full">{candidate.name}</h3>

                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 450, damping: 9 }}
                    onClick={() => handleVote(candidate.id)}
                    className={`w-full py-4 mt-auto rounded-2xl font-bold text-xl text-white shadow-[0_4px_15px_rgba(0,0,0,0.3)] cursor-pointer transition-colors ${buttonColor}`}
                  >
                    VOTE
                  </motion.button>
                </motion.div>
              ))}
            </div>

          </motion.div>
        )}

        {step === "success" && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="w-full max-w-md bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-12 rounded-[2.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col items-center text-center relative z-10 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
            <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
              <CheckCircle className="w-12 h-12 text-green-400" />
            </div>
            <h2 className="text-3xl font-black text-white mb-2">Vote Cast Successfully!</h2>
            <p className="text-blue-100/70 mb-6">Your vote has been securely recorded.</p>
            
            <div className="bg-black/40 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 w-full mb-8">
              <p className="text-blue-100/50 text-xs mb-1.5 uppercase tracking-widest font-semibold">Secure Receipt Hash</p>
              <p className="text-white font-mono text-xl tracking-widest font-bold">{receiptHash}</p>
            </div>

            <p className="text-sm text-zinc-500">Redirecting to home in 2 seconds...</p>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
