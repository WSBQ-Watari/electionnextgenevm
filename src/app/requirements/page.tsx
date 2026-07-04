"use client";

import { motion, Variants } from "framer-motion";
import { ChevronLeft, ShieldCheck, UserCheck, AlertTriangle, Scale, BookOpen, Fingerprint } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RequirementsPage() {
  const router = useRouter();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col relative overflow-hidden font-sans">
      {/* Organic Floating Background Orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{
            x: [0, 35, -45, 0],
            y: [0, -40, 35, 0],
            scale: [1, 1.1, 0.95, 1]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-10%] left-[-10%] w-[55%] h-[55%] rounded-full bg-indigo-600/10 blur-[130px]" 
        />
        <motion.div 
          animate={{
            x: [0, -45, 35, 0],
            y: [0, 35, -40, 0],
            scale: [1, 0.95, 1.1, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[55%] h-[55%] rounded-full bg-purple-600/10 blur-[130px]" 
        />
      </div>

      <header className="bg-zinc-900/40 backdrop-blur-xl border-b border-white/10 p-6 flex justify-between items-center relative z-20 sticky top-0 shadow-lg shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
        <motion.button 
          whileHover={{ scale: 1.04, x: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 11 }}
          onClick={() => router.push('/')} 
          className="text-indigo-100/70 hover:text-white flex items-center gap-2 transition font-medium cursor-pointer text-sm"
        >
          <ChevronLeft className="w-5 h-5" /> Back to Home
        </motion.button>
        <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 absolute left-1/2 -translate-x-1/2 uppercase tracking-widest hidden md:block">
          Official Election Guidelines
        </h1>
        <div className="w-24 hidden md:block" /> {/* Spacer */}
      </header>

      <main className="flex-1 p-6 md:p-12 overflow-y-auto z-10 custom-scrollbar">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-5xl mx-auto space-y-12"
        >
          {/* Section 1: Candidate Eligibility */}
          <motion.section 
            variants={itemVariants} 
            whileHover={{ scale: 1.01, y: -4 }}
            transition={{ type: "spring", stiffness: 350, damping: 12 }}
            className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden group hover:border-indigo-500/30 transition-colors duration-500"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-500 to-indigo-500" />
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-indigo-500/20 rounded-2xl border border-indigo-500/30">
                <UserCheck className="w-8 h-8 text-indigo-400" />
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight">Candidate Eligibility Criteria</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-4">
              <motion.div whileHover={{ y: -2 }} className="bg-black/40 p-6 rounded-2xl border border-white/5 transition-all">
                <h3 className="text-xl font-bold text-blue-400 mb-2">Academic Standing</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">Candidates must have secured a minimum of 75% aggregate marks in the previous academic year with no active backlogs.</p>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} className="bg-black/40 p-6 rounded-2xl border border-white/5 transition-all">
                <h3 className="text-xl font-bold text-indigo-400 mb-2">Attendance</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">A strict minimum attendance of 80% in the current and previous academic sessions is mandatory to file a nomination.</p>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} className="bg-black/40 p-6 rounded-2xl border border-white/5 transition-all">
                <h3 className="text-xl font-bold text-purple-400 mb-2">Disciplinary Record</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">Candidates must have a clean disciplinary record. Any major warnings or suspensions will result in immediate disqualification.</p>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} className="bg-black/40 p-6 rounded-2xl border border-white/5 transition-all">
                <h3 className="text-xl font-bold text-pink-400 mb-2">Age Limit</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">The candidate must fall within the designated age bracket for their respective council position as per the school board directives.</p>
              </motion.div>
            </div>
          </motion.section>

          {/* Section 2: Campaign Rules */}
          <motion.section 
            variants={itemVariants} 
            whileHover={{ scale: 1.01, y: -4 }}
            transition={{ type: "spring", stiffness: 350, damping: 12 }}
            className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden group hover:border-yellow-500/30 transition-colors duration-500"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-yellow-500 to-orange-500" />
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-yellow-500/20 rounded-2xl border border-yellow-500/30">
                <Scale className="w-8 h-8 text-yellow-400" />
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight">Campaign Rules & Code of Conduct</h2>
            </div>
            <ul className="space-y-4 pl-4">
              <motion.li whileHover={{ y: -2 }} className="flex gap-4 p-4 bg-black/40 rounded-2xl border border-white/5 items-start transition-all">
                <ShieldCheck className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-bold mb-1">Fair Play</p>
                  <p className="text-zinc-400 text-sm leading-relaxed">Campaigning must be conducted peacefully without disrupting classes. Personal attacks or defamation of rival candidates is strictly prohibited.</p>
                </div>
              </motion.li>
              <motion.li whileHover={{ y: -2 }} className="flex gap-4 p-4 bg-black/40 rounded-2xl border border-white/5 items-start transition-all">
                <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-bold mb-1">Restricted Zones</p>
                  <p className="text-zinc-400 text-sm leading-relaxed">No posters, canvassing, or gathering is allowed within 50 meters of the EVM voting kiosk on election day.</p>
                </div>
              </motion.li>
              <motion.li whileHover={{ y: -2 }} className="flex gap-4 p-4 bg-black/40 rounded-2xl border border-white/5 items-start transition-all">
                <BookOpen className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-bold mb-1">Financial Limits</p>
                  <p className="text-zinc-400 text-sm leading-relaxed">Strict limits apply to campaign spending. Bribery, distribution of gifts, or offering favors to voters will result in immediate termination of candidacy.</p>
                </div>
              </motion.li>
            </ul>
          </motion.section>

          {/* Section 3: Voter Guidelines */}
          <motion.section 
            variants={itemVariants} 
            whileHover={{ scale: 1.01, y: -4 }}
            transition={{ type: "spring", stiffness: 350, damping: 12 }}
            className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden group hover:border-emerald-500/30 transition-colors duration-500"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-emerald-400 to-green-600" />
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-emerald-500/20 rounded-2xl border border-emerald-500/30">
                <Fingerprint className="w-8 h-8 text-emerald-400" />
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight">Voter Guidelines</h2>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 pl-4 items-center">
              <div className="flex-1 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold flex-shrink-0">1</div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-1">Identity Verification</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">You must enter your Admission Number into the Kiosk. Your Roll Number and Class will be displayed for final verification.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold flex-shrink-0">2</div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-1">Biometric Authentication</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">Once details are confirmed, place your finger on the biometric scanner to securely authenticate your identity.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold flex-shrink-0">3</div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-1">Cast Your Vote</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">Tap on the logo of your preferred candidate. A secure 64-bit receipt hash will be generated confirming your anonymous vote.</p>
                  </div>
                </div>
              </div>
              <motion.div whileHover={{ scale: 1.02 }} className="w-full md:w-1/3 bg-black/50 p-6 rounded-2xl border border-red-500/20 flex flex-col items-center text-center">
                <AlertTriangle className="w-12 h-12 text-red-500 mb-4 animate-bounce" />
                <h4 className="text-red-400 font-bold mb-2 uppercase tracking-widest text-sm">Warning</h4>
                <p className="text-zinc-500 text-sm leading-relaxed">The EVM utilizes an immutable ledger. Attempting to vote twice or tamper with the kiosk will instantly flag your ID and trigger a lockdown protocol.</p>
              </motion.div>
            </div>
          </motion.section>
        </motion.div>
      </main>
    </div>
  );
}
