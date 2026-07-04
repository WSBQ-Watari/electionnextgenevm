"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { LogIn, Tv, CheckCircle, FileText, Presentation } from "lucide-react";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen relative overflow-hidden bg-zinc-950 flex flex-col items-center justify-center p-4">
      {/* Dynamic Floating Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.15, 0.9, 1]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600/20 blur-[130px]" 
        />
        <motion.div 
          animate={{
            x: [0, -30, 45, 0],
            y: [0, 50, -40, 0],
            scale: [1, 0.9, 1.1, 1]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-600/20 blur-[130px]" 
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
        className="max-w-2xl w-full z-10"
      >
        <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] rounded-[2.5rem] p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
          
          <motion.div 
            whileHover={{ scale: 1.08, rotate: 3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-[0_8px_30px_rgba(59,130,246,0.3)] cursor-pointer"
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>
          
          <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 tracking-tight mb-4">
            Next-Gen EVM
          </h1>
          <p className="text-lg text-zinc-300 max-w-lg mx-auto leading-relaxed">
            The ultimate secure, highly aesthetic, and fully offline Electronic Voting Machine for student elections.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 w-full">
            <motion.button 
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 11 }}
              onClick={() => router.push('/admin')}
              className="px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-colors backdrop-blur-md shadow-lg cursor-pointer"
            >
              <LogIn className="w-5 h-5 text-blue-400" /> Admin Login
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 11 }}
              onClick={() => router.push('/spectator')}
              className="px-6 py-4 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 hover:border-purple-500/30 text-purple-200 font-bold rounded-2xl flex items-center justify-center gap-3 transition-colors backdrop-blur-md shadow-lg cursor-pointer"
            >
              <Tv className="w-5 h-5 text-purple-400" /> Spectator Dashboard
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 11 }}
              onClick={() => router.push('/requirements')}
              className="px-6 py-4 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 hover:border-indigo-500/30 text-indigo-200 font-bold rounded-2xl flex items-center justify-center gap-3 transition-colors backdrop-blur-md shadow-lg cursor-pointer"
            >
              <FileText className="w-5 h-5 text-indigo-400" /> Election Guidelines
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 11 }}
              onClick={() => router.push('/presentation')}
              className="px-6 py-4 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 hover:border-emerald-500/30 text-emerald-200 font-bold rounded-2xl flex items-center justify-center gap-3 transition-colors backdrop-blur-md shadow-lg cursor-pointer"
            >
              <Presentation className="w-5 h-5 text-emerald-400" /> Presentation Mode
            </motion.button>
          </div>
        </div>
      </motion.div>

      <footer className="absolute bottom-8 text-white/20 text-xs font-semibold uppercase tracking-widest z-10">
        Made by Abhay & Parv with lots of ☕
      </footer>
    </div>
  );
}
