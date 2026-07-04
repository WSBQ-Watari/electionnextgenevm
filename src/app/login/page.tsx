'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const [electionId, setElectionId] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState('');
  const [mode, setMode] = useState<'login' | 'info'>('login');

  useEffect(() => {
    // Check if already logged in
    fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'status' }) })
      .then(r => r.json())
      .then(data => {
        if (data.loggedIn) router.replace('/');
        else setChecking(false);
      })
      .catch(() => setChecking(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!electionId.trim() || !password.trim()) {
      setError('Both fields are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', electionId: electionId.trim(), password: password.trim() })
      });
      const data = await res.json();
      if (data.success) {
        router.push('/');
      } else {
        setError(data.error || 'Login failed.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="w-10 h-10 border-2 border-indigo-400 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center overflow-hidden relative px-4">
      
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-purple-600/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo / Icon */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-indigo-600/30 border border-indigo-500/40 backdrop-blur-xl mb-4 shadow-2xl"
          >
            <span className="text-4xl">🗳️</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-black text-white tracking-tight"
          >
            EVM Cloud Sync
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-indigo-300/70 text-sm mt-1"
          >
            Enter your Election ID & Password to access your election data from any device.
          </motion.p>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, type: 'spring', stiffness: 260, damping: 22 }}
          className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <AnimatePresence mode="wait">
            {mode === 'login' ? (
              <motion.form
                key="login-form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                onSubmit={handleLogin}
                className="space-y-5"
              >
                {/* Election ID Field */}
                <div>
                  <label className="block text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">
                    Election ID
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="text"
                    value={electionId}
                    onChange={e => setElectionId(e.target.value)}
                    placeholder="e.g. vidhya_bharti_2026"
                    className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-indigo-400/60 focus:bg-white/10 transition-all text-sm"
                    autoComplete="username"
                  />
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Your secret password"
                      className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-indigo-400/60 focus:bg-white/10 transition-all text-sm pr-12"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(v => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80 transition-colors text-lg"
                    >
                      {showPass ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>

                {/* Error */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -8, height: 0 }}
                      className="bg-red-500/15 border border-red-500/30 rounded-xl px-4 py-3 text-red-300 text-sm"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-indigo-900/40 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                      />
                      Connecting...
                    </>
                  ) : (
                    <>🔐 Access Election</>
                  )}
                </motion.button>

                <p
                  onClick={() => setMode('info')}
                  className="text-center text-white/40 text-xs cursor-pointer hover:text-indigo-400 transition-colors mt-2"
                >
                  New here? How does this work? →
                </p>
              </motion.form>
            ) : (
              <motion.div
                key="info-panel"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="space-y-4"
              >
                <h2 className="text-white font-bold text-lg">How Cloud Sync Works</h2>
                <div className="space-y-3 text-sm text-white/60">
                  <div className="flex gap-3">
                    <span className="text-2xl">🖥️</span>
                    <p><strong className="text-white/80">On the voting laptop:</strong> Enter any Election ID (like <code className="text-indigo-400">vidhya2026</code>) and a password. Initialize your election normally.</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-2xl">📱</span>
                    <p><strong className="text-white/80">On the Principal's phone:</strong> Go to this same URL and enter the exact same Election ID and password. You will instantly see the same live election data!</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-2xl">🌐</span>
                    <p><strong className="text-white/80">No Wi-Fi needed:</strong> Works over mobile data, any network, anywhere in the world as long as both devices can access the internet.</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-2xl">🔒</span>
                    <p><strong className="text-white/80">Private & secure:</strong> Your election data is isolated under your unique ID + password combination. Nobody else can access it.</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setMode('login')}
                  className="w-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
                >
                  ← Back to Login
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <p className="text-center text-white/20 text-xs mt-6 uppercase tracking-widest">
          Made by Abhay & Parv with lots of ☕
        </p>
      </motion.div>
    </div>
  );
}
