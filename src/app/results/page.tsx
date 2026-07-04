"use client";

import { useEffect, useState, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, ChevronLeft, Download, Film, Coins } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

function ResultsContent() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCredits, setShowCredits] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const electionName = searchParams.get('election');

  useEffect(() => {
    fetchResults();
  }, [electionName]);

  const fetchResults = async () => {
    try {
      const url = electionName ? `/api/results?election=${electionName}` : "/api/results";
      const res = await fetch(url);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setData(json);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">Calculating Results...</div>;
  if (error) return <div className="min-h-screen bg-zinc-950 text-red-500 flex items-center justify-center">{error}</div>;

  const handleFinish = () => {
    setShowCredits(true);
    const audio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"); // placeholder royalty free music
    audio.volume = 0.5;
    audio.play().catch(e => console.log("Audio play blocked by browser", e));
  };

  const ResultColumn = ({ title, resultsData, theme }: { title: string, resultsData: any, theme: 'blue' | 'pink' | 'purple' }) => {
    if (!resultsData || !resultsData.all || resultsData.all.length === 0) return <div className="flex-1 flex items-center justify-center text-zinc-500 font-medium">No Candidates</div>;
    
    const { winner, margin, all, nota } = resultsData;
    const isTie = margin === 0 && all.length > 1 && all[0].votes === all[1].votes && all[0].votes > 0;
    
    const bgColors = theme === 'blue' ? 'bg-blue-950/20' : theme === 'pink' ? 'bg-pink-950/20' : 'bg-purple-950/20';
    const textColors = theme === 'blue' ? 'text-blue-400' : theme === 'pink' ? 'text-pink-400' : 'text-purple-400';
    const borderColors = theme === 'blue' ? 'border-blue-900/50' : theme === 'pink' ? 'border-pink-900/50' : 'border-purple-900/50';

    const springTransition = { type: "spring" as const, stiffness: 200, damping: 12 };

    return (
      <div className={`flex-1 p-8 flex flex-col ${bgColors} ${borderColors} border-x relative z-10`}>
        <h2 className={`text-3xl font-black uppercase tracking-widest text-center mb-8 ${textColors}`}>{title} Election</h2>
        
        {isTie ? (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            transition={springTransition}
            className="bg-zinc-900/40 backdrop-blur-xl border border-yellow-500/30 rounded-[2.5rem] p-8 flex flex-col items-center mb-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]"
          >
            <Coins className="w-16 h-16 text-yellow-500 mb-4 animate-bounce" />
            <h3 className="text-3xl font-black text-white text-center">IT'S A TIE!</h3>
            <p className="text-yellow-100/70 text-center mt-2 text-sm font-medium">Manual tie-breaker protocol required.</p>
            <div className="flex gap-4 mt-6">
              <motion.div whileHover={{ scale: 1.05 }} className="text-center bg-black/40 p-4 rounded-2xl border border-white/5">
                <img src={all[0].logoDataUrl} className="w-16 h-16 rounded-full mx-auto object-cover bg-zinc-800" />
                <p className="text-white mt-2 font-bold text-sm">{all[0].name}</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="text-center bg-black/40 p-4 rounded-2xl border border-white/5">
                <img src={all[1].logoDataUrl} className="w-16 h-16 rounded-full mx-auto object-cover bg-zinc-800" />
                <p className="text-white mt-2 font-bold text-sm">{all[1].name}</p>
              </motion.div>
            </div>
          </motion.div>
        ) : winner && winner.votes > 0 ? (
          <motion.div 
            initial={{ y: 40, opacity: 0, scale: 0.95 }} 
            animate={{ y: 0, opacity: 1, scale: 1 }} 
            transition={springTransition}
            className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 flex flex-col items-center mb-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-bl-full blur-2xl pointer-events-none" />
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <Trophy className="w-20 h-20 text-yellow-500 mb-6 drop-shadow-[0_0_20px_rgba(234,179,8,0.4)]" />
            </motion.div>
            <motion.img 
              whileHover={{ scale: 1.05 }}
              src={winner.logoDataUrl} 
              alt="Winner" 
              className="w-32 h-32 rounded-full object-cover border-4 border-yellow-500 mb-4 z-10 bg-black/50 shadow-2xl" 
            />
            <h3 className="text-4xl font-black text-white text-center z-10 tracking-tight">{winner.name}</h3>
            
            <div className="mt-8 flex gap-8 w-full justify-center text-center z-10">
              <div>
                <p className="text-3xl font-black text-white">{winner.votes}</p>
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-semibold">Total Votes</p>
              </div>
              <div>
                <p className="text-3xl font-black text-emerald-400">+{margin}</p>
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-semibold">Margin</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ y: 40, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={springTransition}
            className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 flex flex-col items-center mb-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]"
          >
            <h3 className="text-2xl font-bold text-white text-center">No votes cast yet.</h3>
          </motion.div>
        )}

        <div className="bg-zinc-900/20 backdrop-blur-md border border-white/5 rounded-3xl p-6 flex-1 shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
          <h4 className="text-lg font-black text-white mb-4 uppercase tracking-wider">Detailed Breakdown</h4>
          <div className="space-y-3">
            {all.map((c: any, idx: number) => (
              <motion.div 
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 11 }}
                key={c.id} 
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 transition-colors hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-3">
                  <span className="text-zinc-500 font-bold w-4">{idx + 1}.</span>
                  <img src={c.logoDataUrl} className="w-8 h-8 rounded-full bg-zinc-800 object-cover" />
                  <span className="text-white font-semibold">{c.name}</span>
                </div>
                <span className="text-zinc-400 font-bold text-sm bg-white/5 px-3 py-1 rounded-lg border border-white/5">{c.votes} votes</span>
              </motion.div>
            ))}
            {nota > 0 && (
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="flex items-center justify-between p-3 rounded-xl bg-red-950/20 border border-red-900/30 mt-4"
              >
                <span className="text-red-400 font-bold ml-7">NOTA (None of the Above)</span>
                <span className="text-red-400 font-bold text-sm bg-red-500/10 px-3 py-1 rounded-lg border border-red-500/10">{nota} votes</span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const totalVotes = data.type === 'vb_council' 
    ? data.boys.all.reduce((a:any,b:any)=>a+b.votes,0) + data.girls.all.reduce((a:any,b:any)=>a+b.votes,0) + data.boys.nota + data.girls.nota
    : data.general.all.reduce((a:any,b:any)=>a+b.votes,0) + data.general.nota;

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col relative overflow-hidden">
      {/* Dynamic Floating Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{
            x: [0, 30, -40, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px]" 
        />
        <motion.div 
          animate={{
            x: [0, -45, 30, 0],
            y: [0, 40, -50, 0],
            scale: [1, 0.9, 1.15, 1]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[120px]" 
        />
      </div>

      <header className="bg-black/40 backdrop-blur-xl border-b border-white/10 p-4 flex justify-between items-center relative z-20">
        <motion.button 
          whileHover={{ scale: 1.04, x: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 11 }}
          onClick={() => router.push('/admin/dashboard')} 
          className="text-blue-100/70 hover:text-white flex items-center gap-2 transition cursor-pointer text-sm font-semibold"
        >
          <ChevronLeft className="w-5 h-5" /> Back to Dashboard
        </motion.button>
        <h1 className="text-xl font-bold text-white absolute left-1/2 -translate-x-1/2 hidden md:block">
          Official Election Results: <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{data.name.replace(/_/g, ' ')}</span> ({data.year})
        </h1>
        <motion.button 
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 11 }}
          onClick={handleFinish} 
          className="bg-white/10 text-white border border-white/20 px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-white/20 transition shadow-[0_0_15px_rgba(255,255,255,0.1)] backdrop-blur-md cursor-pointer text-sm"
        >
          <Film className="w-4 h-4" /> End Credits
        </motion.button>
      </header>

      <div className="flex-1 flex flex-col md:flex-row relative">
        {data.type === 'vb_council' ? (
          <>
            <ResultColumn title="Boys" resultsData={data.boys} theme="blue" />
            <ResultColumn title="Girls" resultsData={data.girls} theme="pink" />
          </>
        ) : (
          <ResultColumn title="General" resultsData={data.general} theme="purple" />
        )}

        <AnimatePresence>
          {showCredits && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-50 bg-black/80 backdrop-blur-3xl flex flex-col items-center justify-end overflow-hidden"
            >
              <motion.div 
                initial={{ y: "100%" }}
                animate={{ y: "-200%" }}
                transition={{ duration: 25, ease: "linear" }}
                className="w-full max-w-2xl text-center space-y-24 pb-32"
              >
                <div className="space-y-4">
                  <h1 className="text-6xl font-black text-white tracking-widest uppercase">EVM {data.year}</h1>
                  <h2 className="text-2xl text-zinc-400">Election Concluded</h2>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl text-zinc-500 uppercase tracking-widest">A Next-Gen Production</h3>
                  <p className="text-3xl font-bold text-white">The Antigravity Team</p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl text-zinc-500 uppercase tracking-widest">Special Thanks</h3>
                  <p className="text-2xl font-bold text-white">The Principal</p>
                  <p className="text-2xl font-bold text-white">The Student Body</p>
                  <p className="text-2xl font-bold text-white">IT Department</p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl text-zinc-500 uppercase tracking-widest">Total Votes Processed</h3>
                  <p className="text-5xl font-black text-emerald-400">{totalVotes}</p>
                </div>

                <div className="space-y-4 pt-32">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/GitHub_Invertocat_Logo.svg/1024px-GitHub_Invertocat_Logo.svg.png" className="w-16 h-16 mx-auto invert opacity-50" />
                  <p className="text-zinc-600 uppercase tracking-widest">100% Secure & Verified</p>
                </div>
              </motion.div>

              <button 
                onClick={() => router.push('/')}
                className="absolute top-8 right-8 text-zinc-500 hover:text-white transition"
              >
                Skip Credits
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">Loading...</div>}>
      <ResultsContent />
    </Suspense>
  );
}
