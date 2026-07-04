"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, CheckCircle, Database, Upload, Play, LogOut, Download, Archive, ChevronRight, ChevronLeft, Trash2, Bot, Users } from "lucide-react";
import { useRouter } from "next/navigation";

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
  date: string;
  month: string;
  status: ElectionStatus;
  candidates: Candidate[];
  votersCount: number;
  boysCount?: number;
  girlsCount?: number;
}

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

export default function AdminDashboard() {
  const [election, setElection] = useState<Election | null>(null);
  const [loading, setLoading] = useState(true);
  const [authChecking, setAuthChecking] = useState(true);
  const router = useRouter();

  // Init Form State
  const [creationStep, setCreationStep] = useState<0 | 1 | 2>(0);
  const [eName, setEName] = useState("");
  const [eType, setEType] = useState<ElectionType>('vb_council');
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState("");
  const [date, setDate] = useState("");

  // Candidate Form State
  const [cName, setCName] = useState("");
  const [cGender, setCGender] = useState<'boy' | 'girl'>('boy');
  const [cLogo, setCLogo] = useState("");

  // Animation State
  const [dashboardTheme, setDashboardTheme] = useState<'neutral' | 'boy' | 'girl'>('neutral');
  const [animatingGender, setAnimatingGender] = useState<'boy' | 'girl' | null>(null);

  // AI Settings State
  const [aiSettings, setAiSettings] = useState({ aiApiKey: "", elevenLabsApiKey: "", elevenLabsVoiceId: "", aiNewsEnabled: false });
  const [showAiSettings, setShowAiSettings] = useState(false);
  const [isSavingAi, setIsSavingAi] = useState(false);

  // Custom Confirm Dialog State
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmText: string;
    confirmStyle: string;
    onConfirm: () => void;
  } | null>(null);

  const confirmAction = (title: string, message: string, confirmText: string, confirmStyle: string, action: () => void) => {
    setConfirmDialog({ isOpen: true, title, message, confirmText, confirmStyle, onConfirm: action });
  };

  useEffect(() => {
    const isAuth = sessionStorage.getItem("adminAuth");
    if (!isAuth) {
      router.push("/admin");
    } else {
      setAuthChecking(false);
      fetchElection();
      fetchConfig();
    }
  }, [router]);

  let themeBorder = "border-white/20";
  let themeBg = "bg-white/10";
  let themeHeaderBg = "bg-gradient-to-r from-blue-900/40 to-purple-900/40 border-blue-500/30";
  let themeBtn = "bg-blue-600 hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.3)]";
  let themeFocus = "focus:border-blue-500";
  let themeAccent = "text-blue-400";
  let themeShadow = "shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]";
  let themeTextMuted = "text-blue-100/80";

  if (dashboardTheme === 'girl') {
    themeBorder = "border-pink-500/30";
    themeBg = "bg-pink-950/20";
    themeHeaderBg = "bg-gradient-to-r from-pink-900/40 to-rose-900/40 border-pink-500/30";
    themeBtn = "bg-pink-600 hover:bg-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.3)]";
    themeFocus = "focus:border-pink-500";
    themeAccent = "text-pink-400";
    themeShadow = "shadow-[0_8px_32px_0_rgba(236,72,153,0.15)]";
    themeTextMuted = "text-pink-100/80";
  } else if (dashboardTheme === 'boy') {
    themeBorder = "border-blue-500/30";
    themeBg = "bg-blue-950/20";
    themeHeaderBg = "bg-gradient-to-r from-blue-900/40 to-cyan-900/40 border-blue-500/30";
    themeBtn = "bg-blue-600 hover:bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]";
    themeFocus = "focus:border-blue-500";
    themeAccent = "text-blue-400";
    themeShadow = "shadow-[0_8px_32px_0_rgba(59,130,246,0.15)]";
    themeTextMuted = "text-blue-100/80";
  }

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

  const fetchConfig = async () => {
    try {
      const res = await fetch("/api/config");
      const data = await res.json();
      setAiSettings(prev => ({
        ...prev,
        aiNewsEnabled: data.aiNewsEnabled,
        elevenLabsVoiceId: data.elevenLabsVoiceId,
        aiApiKey: data.hasAiApiKey ? "********-********-********" : "",
        elevenLabsApiKey: data.hasElevenLabsApiKey ? "********-********-********" : ""
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveAiSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingAi(true);
    
    // Only send keys if they were actually changed (don't send the asterisks)
    const payload: any = {
      aiNewsEnabled: aiSettings.aiNewsEnabled,
      elevenLabsVoiceId: aiSettings.elevenLabsVoiceId
    };
    
    if (aiSettings.aiApiKey && !aiSettings.aiApiKey.includes('********')) {
      payload.aiApiKey = aiSettings.aiApiKey;
    }
    if (aiSettings.elevenLabsApiKey && !aiSettings.elevenLabsApiKey.includes('********')) {
      payload.elevenLabsApiKey = aiSettings.elevenLabsApiKey;
    }

    try {
      const res = await fetch("/api/config", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        alert("AI Settings saved successfully!");
        fetchConfig();
      } else {
        alert("Failed to save settings.");
      }
    } catch (err) {
      console.error(err);
      alert("Error saving settings.");
    } finally {
      setIsSavingAi(false);
    }
  };

  const handleInitElection = async (e: React.FormEvent) => {
    e.preventDefault();

    let finalName = eName;
    if (eType === 'vb_council') {
      finalName = `VB_Student_Council_${year}`;
    } else if (!eName) {
      return alert("Election name is required.");
    }

    const res = await fetch("/api/election", {
      method: "POST",
      body: JSON.stringify({
        action: 'init',
        payload: { name: finalName, type: eType, year, date, month }
      })
    });

    const data = await res.json();
    if (data.error) {
      alert(data.error);
      return;
    }

    fetchElection();
  };

  const handleAddCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName) return alert("Candidate Name is required!");
    if (!cLogo) return alert("Logo is required!");

    await fetch("/api/election/candidate", {
      method: "POST",
      body: JSON.stringify({
        name: cName,
        partyName: "",
        slogan: "",
        gender: election?.type === 'vb_council' ? cGender : undefined,
        logoDataUrl: cLogo || "https://via.placeholder.com/150"
      })
    });

    setCName("");
    setCLogo("");
    fetchElection();
  };

  const handleDeleteCandidate = (candidateId: string) => {
    confirmAction(
      "Remove Candidate",
      "Are you sure you want to remove this candidate? This action cannot be undone.",
      "Remove",
      "bg-red-500 hover:bg-red-600 shadow-[0_0_20px_rgba(239,68,68,0.3)] text-white",
      async () => {
        await fetch(`/api/election/candidate?id=${candidateId}`, { method: "DELETE" });
        fetchElection();
        setConfirmDialog(null);
      }
    );
  };

  const handleUpdateStatus = async (newStatus: ElectionStatus) => {
    if (!election) return;
    await fetch("/api/election", {
      method: "POST",
      body: JSON.stringify({ action: "update_status", payload: { name: election.name, status: newStatus } })
    });
    fetchElection();
  };

  const handleStartVotingFlow = async (newStatus: ElectionStatus) => {
    if (!election) return;
    // Open Kiosk in new tab with startup flag immediately to bypass popup blockers
    window.open(`/kiosk?startup=${newStatus}`, '_blank');
    
    // Update the database status
    const res = await fetch("/api/election", {
      method: "POST",
      body: JSON.stringify({ action: "update_status", payload: { name: election.name, status: newStatus } })
    });
    
    if (res.ok) {
      fetchElection();
    }
  };

  const handleStopElection = () => {
    if (!election) return;
    confirmAction(
      "Stop Election Early",
      "Are you sure you want to STOP the election early? This will complete the election and prevent further voting.",
      "End Election",
      "bg-amber-500 hover:bg-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.3)] text-white",
      async () => {
        await handleUpdateStatus('completed');
        setConfirmDialog(null);
      }
    );
  };

  const handleArchiveElection = () => {
    if (!election) return;
    confirmAction(
      "Archive Election",
      `Are you sure you want to ARCHIVE the ${election.name} election? This will move it to history and allow starting a new one.`,
      "Archive",
      "bg-zinc-700 hover:bg-zinc-600 text-white",
      async () => {
        await fetch("/api/election", {
          method: "POST",
          body: JSON.stringify({ action: "archive", payload: { name: election.name } })
        });
        setElection(null);
        setConfirmDialog(null);
      }
    );
  };

  const handleDeleteElection = () => {
    if (!election) return;
    confirmAction(
      "Delete Election Data",
      `Are you absolutely sure you want to DELETE the ${election.name} election? All data and votes will be permanently lost!`,
      "Permanently Delete",
      "bg-red-600 hover:bg-red-500 shadow-[0_0_20px_rgba(220,38,38,0.5)] text-white",
      async () => {
        await fetch("/api/election", {
          method: "POST",
          body: JSON.stringify({ action: "delete", payload: { name: election.name } })
        });
        setElection(null);
        setConfirmDialog(null);
      }
    );
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, gender?: 'boy' | 'girl') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("append", "true");
    if (gender) formData.append("explicitGender", gender);

    const res = await fetch("/api/election/upload-voters", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    if (data.success) {
      alert(`Successfully loaded ${data.count} voters! Total is now ${data.totalCount}.`);
      fetchElection();
    } else {
      alert("Error: " + data.error);
    }
  };

  const handleClearVoters = () => {
    confirmAction(
      "Clear Voter Database",
      "Are you sure you want to clear all loaded voters? You will need to upload them again.",
      "Clear Voters",
      "bg-red-500 hover:bg-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.3)]",
      async () => {
        await fetch("/api/election/upload-voters", { method: "DELETE" });
        fetchElection();
        setConfirmDialog(null);
      }
    );
  };

  const downloadTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8,Admission No,Roll No,Name,Class,Father Name\n1001,1,John Doe,10A,Mr. Doe\n1002,2,Jane Smith,10B,Mr. Smith";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "VOTER_STUDENT_TEMPLATE.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (authChecking || loading) return <div className="p-8 text-white">Loading...</div>;

  const canStartVoting = election && election.candidates.length > 0 && election.votersCount > 0;

  return (
    <div className="min-h-screen relative overflow-hidden bg-black p-8 text-white">
      {/* Dynamic Background with Theme Transition */}
      <div className="absolute inset-0 z-0 pointer-events-none transition-colors duration-1000">
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] animate-pulse transition-colors duration-1000 ${dashboardTheme === 'girl' ? 'bg-pink-600/20' : dashboardTheme === 'boy' ? 'bg-blue-600/20' : 'bg-blue-600/10'
          }`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] animate-pulse transition-colors duration-1000 ${dashboardTheme === 'girl' ? 'bg-rose-600/20' : dashboardTheme === 'boy' ? 'bg-cyan-600/20' : 'bg-purple-600/10'
          }`} style={{ animationDelay: "2s" }} />
      </div>

      {/* Gender Selection Overlay Animation & Tsunami */}
      <AnimatePresence>
        {animatingGender && (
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
              {animatingGender === 'girl' ? <GirlSVG /> : <BoySVG />}
            </motion.div>

            {/* Tsunami Wave Animation */}
            <motion.div
              initial={{ top: "100vh" }}
              animate={{ top: "-50vh" }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="absolute left-0 w-[100vw] h-[200vh] z-0"
            >
              <svg viewBox="0 0 1440 320" className="w-[100vw] h-[15vh] preserve-3d" preserveAspectRatio="none">
                <path fill={animatingGender === 'girl' ? '#EC4899' : '#3B82F6'} d="M0,128L80,138.7C160,149,320,171,480,165.3C640,160,800,128,960,122.7C1120,117,1280,139,1360,149.3L1440,160L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
              </svg>
              <div className={`w-full h-full ${animatingGender === 'girl' ? 'bg-pink-500' : 'bg-blue-500'}`} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto space-y-8 relative z-10">

        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-white">Admin Dashboard</h1>
            <p className="text-zinc-400 text-sm mt-1">Manage Student Elections securely.</p>
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            {election && (
               <motion.button 
                 whileHover={{ scale: 1.04, y: -2 }}
                 whileTap={{ scale: 0.97 }}
                 transition={{ type: "spring", stiffness: 400, damping: 11 }}
                 onClick={() => {
                   confirmAction(
                     "Create New Election",
                     "Creating a new election will automatically archive the current active election. Do you want to proceed?",
                     "Proceed",
                     "bg-blue-600 hover:bg-blue-500 text-white",
                     async () => {
                       await fetch("/api/election", {
                         method: "POST",
                         body: JSON.stringify({ action: "archive", payload: { name: election.name } })
                       });
                       setElection(null);
                       setCreationStep(1);
                       setConfirmDialog(null);
                     }
                   );
                }} className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition font-bold shadow-md cursor-pointer text-sm">
                  + Create New
               </motion.button>
            )}
            {!election && creationStep === 0 && (
               <motion.button 
                 whileHover={{ scale: 1.04, y: -2 }}
                 whileTap={{ scale: 0.97 }}
                 transition={{ type: "spring", stiffness: 400, damping: 11 }}
                 onClick={() => setCreationStep(1)} 
                 className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition font-bold shadow-md cursor-pointer text-sm"
               >
                  + Create New
               </motion.button>
            )}
            <motion.button 
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 11 }}
              onClick={() => router.push('/requirements')} 
              className="px-4 py-2.5 bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600/30 rounded-xl transition font-semibold border border-indigo-500/30 cursor-pointer text-sm"
            >
              Election Guidelines
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 11 }}
              onClick={() => router.push('/spectator')} 
              className="px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl transition font-semibold cursor-pointer text-sm"
            >
              View Spectator Page
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 11 }}
              onClick={() => {
                confirmAction(
                  "Factory Reset App",
                  "WARNING: This will instantly DELETE all elections, voters, candidate assets, and results from the server! This action cannot be undone. Are you sure you want to completely reset the application?",
                  "Yes, Nuke Everything",
                  "bg-red-600 hover:bg-red-700 text-white shadow-[0_0_20px_rgba(220,38,38,0.5)]",
                  async () => {
                    await fetch("/api/election", {
                      method: "POST",
                      body: JSON.stringify({ action: "factory_reset" })
                    });
                    setElection(null);
                    setCreationStep(0);
                    setConfirmDialog(null);
                  }
                );
              }} className="px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-xl transition font-bold shadow-md cursor-pointer text-sm"
            >
              Factory Reset App
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 11 }}
              onClick={() => {
                sessionStorage.removeItem("adminAuth");
                router.push('/admin');
              }} className="px-4 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition font-semibold cursor-pointer text-sm"
            >
              Logout
            </motion.button>
          </div>
        </header>

        {/* SECTION 1: Initialize Election */}
        {!election && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-[2rem] shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] min-h-[400px] flex flex-col justify-center items-center">

            {/* Step 0: Initial Button */}
            {creationStep === 0 && (
              <div className="text-center">
                <div className="w-24 h-24 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Plus className="w-12 h-12 text-blue-500" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">No Active Election</h2>
                <p className="text-zinc-400 mb-8 max-w-md mx-auto">Get started by creating a new election. You will be able to customize candidates, upload voters, and manage the entire voting process.</p>
                <button
                  onClick={() => setCreationStep(1)}
                  className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transform hover:-translate-y-1"
                >
                  Create New Election
                </button>
              </div>
            )}

            {/* Step 1: Select Type */}
            {creationStep === 1 && (
              <div className="w-full">
                <div className="flex items-center gap-4 mb-8">
                  <button onClick={() => setCreationStep(0)} className="text-zinc-500 hover:text-white transition">
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <h2 className="text-2xl font-bold text-white">Select Election Type</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                  <div
                    onClick={() => { setEType('vb_council'); setCreationStep(2); }}
                    className="bg-black/40 border-2 border-white/10 hover:border-blue-500 p-8 rounded-2xl cursor-pointer transition group backdrop-blur-md"
                  >
                    <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                      <Users className="w-8 h-8 text-blue-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Vidhya Bharti Student Election</h3>
                    <p className="text-zinc-400">Two-phase voting process. Boys vote first, followed by Girls. Specific gender constraints apply to candidates and voters.</p>
                  </div>

                  <div
                    onClick={() => { setEType('normal'); setCreationStep(2); }}
                    className="bg-black/40 border-2 border-white/10 hover:border-purple-500 p-8 rounded-2xl cursor-pointer transition group backdrop-blur-md"
                  >
                    <div className="w-16 h-16 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                      <CheckCircle className="w-8 h-8 text-purple-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Normal Election</h3>
                    <p className="text-zinc-400">Standard single-phase voting process. Up to 10 candidates. Everyone votes in a unified pool.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Form Details */}
            {creationStep === 2 && (
              <div className="w-full">
                <div className="flex items-center gap-4 mb-8">
                  <button onClick={() => setCreationStep(1)} className="text-zinc-500 hover:text-white transition">
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Election Details</h2>
                    <p className="text-blue-400 text-sm font-medium uppercase tracking-widest">{eType === 'vb_council' ? 'Vidhya Bharti Student Election' : 'Normal Election'}</p>
                  </div>
                </div>

                <form onSubmit={handleInitElection} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto bg-black/40 p-8 rounded-2xl border border-white/10 backdrop-blur-md">
                  {eType === 'normal' ? (
                    <div className="md:col-span-3">
                      <label className="block text-sm font-medium text-blue-100/80 mb-2">Election Name</label>
                      <input required placeholder="e.g. Class 10 Monitor Election" value={eName} onChange={e => setEName(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-lg text-white focus:border-blue-500 focus:outline-none transition backdrop-blur-sm" />
                    </div>
                  ) : (
                    <div className="md:col-span-3">
                      <label className="block text-sm font-medium text-blue-100/80 mb-2">Election Name</label>
                      <input disabled value={`VB Student Council ${year}`} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-lg text-white/50 cursor-not-allowed backdrop-blur-sm" />
                      <p className="text-blue-100/50 text-xs mt-2">Vidhya Bharti elections are automatically named and limited to one per year.</p>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-blue-100/80 mb-2">Year</label>
                    <input type="number" required value={year} onChange={e => setYear(Number(e.target.value))} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 focus:outline-none transition backdrop-blur-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-100/80 mb-2">Month</label>
                    <input type="text" required placeholder="e.g. November" value={month} onChange={e => setMonth(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 focus:outline-none transition backdrop-blur-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blue-100/80 mb-2">Date</label>
                    <input type="text" required placeholder="e.g. 15th" value={date} onChange={e => setDate(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 focus:outline-none transition backdrop-blur-sm" />
                  </div>

                  <div className="md:col-span-3 mt-4">
                    <button type="submit" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 w-full transition shadow-lg flex items-center justify-center gap-2">
                      <Database className="w-5 h-5" /> Initialize Election Directory
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        )}

        {/* SECTION 2: Active Election Exists */}
        {election && (
          <div className="space-y-8">
            <div className={`bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] transition-all duration-700`}>
              <div>
                <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 uppercase tracking-wide">{election.name.replace(/_/g, ' ')}</h2>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="text-blue-300 text-xs bg-blue-500/10 px-3 py-1.5 rounded-xl border border-blue-500/20 font-semibold uppercase tracking-wider">
                    Type: <span className="font-black text-white">{election.type === 'vb_council' ? 'VB Student Council' : 'Normal General'}</span>
                  </span>
                  <span className="text-purple-300 text-xs bg-purple-500/10 px-3 py-1.5 rounded-xl border border-purple-500/20 font-semibold uppercase tracking-wider">
                    Status: <span className="font-black text-white">{election.status.replace('_', ' ')}</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                {election.status === 'setup_candidates' && election.type === 'vb_council' && (
                  <motion.button 
                    disabled={!canStartVoting} 
                    onClick={() => handleStartVotingFlow('boys_voting')} 
                    whileHover={canStartVoting ? { scale: 1.04, y: -2 } : {}}
                    whileTap={canStartVoting ? { scale: 0.97 } : {}}
                    transition={{ type: "spring", stiffness: 400, damping: 11 }}
                    className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer w-full md:w-auto justify-center ${canStartVoting ? 'bg-white text-black hover:bg-zinc-200 shadow-md shadow-white/10' : 'bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-50'}`}
                  >
                    <Play className="w-5 h-5 fill-current" /> Start Voting
                  </motion.button>
                )}

                {election.status === 'setup_candidates' && election.type === 'normal' && (
                  <motion.button 
                    disabled={!canStartVoting} 
                    onClick={() => handleStartVotingFlow('voting_active')} 
                    whileHover={canStartVoting ? { scale: 1.04, y: -2 } : {}}
                    whileTap={canStartVoting ? { scale: 0.97 } : {}}
                    transition={{ type: "spring", stiffness: 400, damping: 11 }}
                    className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer w-full md:w-auto justify-center ${canStartVoting ? 'bg-white text-black hover:bg-zinc-200 shadow-md shadow-white/10' : 'bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-50'}`}
                  >
                    <Play className="w-5 h-5 fill-current" /> Start Voting
                  </motion.button>
                )}

                {election.status === 'voting_active' && (
                  <motion.button 
                    onClick={() => handleUpdateStatus('completed')} 
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 11 }}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer w-full md:w-auto justify-center shadow-lg"
                  >
                    <CheckCircle className="w-5 h-5" /> Complete Election
                  </motion.button>
                )}

                {election.status === 'boys_voting' && (
                  <motion.button 
                    onClick={() => handleStartVotingFlow('girls_voting')} 
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 11 }}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer w-full md:w-auto justify-center shadow-lg"
                  >
                    <CheckCircle className="w-5 h-5" /> Complete Boys Phase (Start Girls Voting)
                  </motion.button>
                )}

                {election.status === 'girls_voting' && (
                  <motion.button 
                    onClick={() => handleUpdateStatus('completed')} 
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 11 }}
                    className="bg-pink-600 hover:bg-pink-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer w-full md:w-auto justify-center shadow-lg"
                  >
                    <CheckCircle className="w-5 h-5" /> Complete Girls Phase
                  </motion.button>
                )}

                {election.status === 'completed' && (
                  <motion.button 
                    onClick={() => router.push(`/results?election=${election.name}`)} 
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 11 }}
                    className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all cursor-pointer w-full md:w-auto justify-center shadow-lg"
                  >
                    View Results <ChevronRight className="w-5 h-5" />
                  </motion.button>
                )}
              </div>
            </div>

            {election.status === 'setup_candidates' && !canStartVoting && (
              <div className="bg-amber-950/30 border border-amber-900/50 p-4 rounded-xl flex items-center gap-3 text-amber-500">
                ⚠️ <span className="text-sm font-medium">To start the election, you must have at least 1 candidate and upload the voter database.</span>
              </div>
            )}

            {/* DATA FEEDING PANEL & CANDIDATES (Setup Phase) */}
            {election.status === 'setup_candidates' && (
              <div className="space-y-8">
                 <div className={`${themeBg} backdrop-blur-2xl border ${themeBorder} p-8 rounded-[2rem] ${themeShadow} relative overflow-hidden transition-all duration-700`}>
                   <div className={`absolute top-0 right-0 p-32 blur-[100px] rounded-full pointer-events-none transition-colors duration-700 ${dashboardTheme === 'girl' ? 'bg-pink-500/10' : 'bg-blue-500/10'}`} />
                   <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                     <Database className={`w-7 h-7 ${themeAccent}`} /> Data Feeding Panel
                   </h3>
 
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                     <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                       <h4 className="text-lg font-bold text-white mb-2">Voter Database Configuration</h4>
                       <p className={`${themeTextMuted} text-sm mb-6`}>Upload the official Excel sheet containing student records. This is required for Kiosk verification.</p>
 
                       <div className="flex flex-col gap-4">
                         <motion.button 
                           whileHover={{ scale: 1.03, y: -2 }}
                           whileTap={{ scale: 0.97 }}
                           transition={{ type: "spring", stiffness: 400, damping: 11 }}
                           onClick={downloadTemplate} 
                           className="w-full py-3 px-4 bg-white/5 text-blue-100/80 hover:text-white rounded-xl hover:bg-white/10 border border-white/10 font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
                         >
                           <Download className="w-4 h-4" /> Download Template.csv
                         </motion.button>
                         
                         {election.type === 'normal' ? (
                           <motion.label 
                             whileHover={{ scale: 1.03, y: -2 }}
                             whileTap={{ scale: 0.97 }}
                             transition={{ type: "spring", stiffness: 400, damping: 11 }}
                             className={`w-full py-3 px-4 ${themeBtn} text-white rounded-xl flex items-center justify-center gap-2 cursor-pointer font-bold transition-colors`}
                           >
                             <Upload className="w-4 h-4" /> Upload .xlsx Data
                             <input type="file" accept=".xlsx,.csv" className="hidden" onChange={(e) => handleFileUpload(e)} />
                           </motion.label>
                         ) : (
                           <div className="flex gap-4">
                             <motion.label 
                               whileHover={{ scale: 1.04, y: -2 }}
                               whileTap={{ scale: 0.97 }}
                               transition={{ type: "spring", stiffness: 400, damping: 11 }}
                               className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl flex items-center justify-center gap-2 cursor-pointer font-bold transition-colors"
                             >
                               <Upload className="w-4 h-4" /> Boys .xlsx
                               <input type="file" accept=".xlsx,.csv" className="hidden" onChange={(e) => handleFileUpload(e, 'boy')} />
                             </motion.label>
                             <motion.label 
                               whileHover={{ scale: 1.04, y: -2 }}
                               whileTap={{ scale: 0.97 }}
                               transition={{ type: "spring", stiffness: 400, damping: 11 }}
                               className="flex-1 py-3 px-4 bg-pink-600 hover:bg-pink-500 text-white rounded-xl flex items-center justify-center gap-2 cursor-pointer font-bold transition-colors"
                             >
                               <Upload className="w-4 h-4" /> Girls .xlsx
                               <input type="file" accept=".xlsx,.csv" className="hidden" onChange={(e) => handleFileUpload(e, 'girl')} />
                             </motion.label>
                           </div>
                         )}
                       </div>
                     </div>
 
                     <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex flex-col justify-center items-center text-center">
                       <p className="text-blue-100/50 font-medium mb-2 uppercase tracking-widest text-xs">Voters Loaded</p>
                       <h2 className={`text-6xl font-black ${election.votersCount > 0 ? 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400' : 'text-white/20'}`}>
                         {election.votersCount}
                       </h2>
                       {election.votersCount > 0 && (
                         <div className="mt-4 flex flex-col items-center gap-2">
                           <div className="flex gap-2 text-xs font-bold uppercase mb-2">
                             <span className="text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-1 rounded-lg">Boys: {election.boysCount || 0}</span>
                             <span className="text-pink-400 bg-pink-500/10 border border-pink-500/20 px-2 py-1 rounded-lg">Girls: {election.girlsCount || 0}</span>
                           </div>
                           <p className="text-green-500 text-sm font-medium flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Data loaded successfully</p>
                           <button onClick={handleClearVoters} className="text-red-400 text-xs hover:text-red-300 transition underline flex items-center gap-1">
                             <Trash2 className="w-3 h-3" /> Clear Data
                           </button>
                         </div>
                       )}
                     </div>
                   </div>
                 </div>
 
                 {/* Candidate Management */}
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                   {/* Form */}
                   <div className={`${themeBg} backdrop-blur-2xl border ${themeBorder} p-8 rounded-[2rem] ${themeShadow} transition-all duration-700`}>
                     <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                       <Plus className={`w-5 h-5 ${themeAccent}`} /> Add Candidate
                     </h3>
                     <form onSubmit={handleAddCandidate} className="space-y-6">
                       <div>
                         <label className={`block text-sm ${themeTextMuted} mb-1`}>Candidate Name</label>
                         <input required value={cName} onChange={e => setCName(e.target.value)} className={`w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white ${themeFocus} focus:outline-none transition backdrop-blur-sm`} />
                       </div>
                      <div>
                        <label className={`block text-sm ${themeTextMuted} mb-1`}>Logo Image (Upload File)</label>
                        <input key="file-input" type="file" accept="image/*" onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => setCLogo(reader.result as string);
                            reader.readAsDataURL(file);
                          }
                        }} className={`w-full bg-black/40 border border-white/10 rounded-xl p-2 text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:${themeBg} file:text-white hover:file:opacity-80 transition backdrop-blur-sm`} />
                        {cLogo && <img src={cLogo} alt="Preview" className="w-12 h-12 mt-2 rounded-full object-cover bg-zinc-800 border border-zinc-700" />}
                      </div>

                      {election.type === 'vb_council' && (
                        <div>
                          <label className="block text-sm text-zinc-400 mb-3">Candidate Category</label>
                          <div className="flex gap-4">
                            {/* Boy Option */}
                            <motion.div
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => {
                                setCGender('boy');
                                setAnimatingGender('boy');
                                setTimeout(() => setDashboardTheme('boy'), 800);
                                setTimeout(() => setAnimatingGender(null), 1500);
                              }}
                              className={`flex-1 cursor-pointer flex flex-col items-center justify-center p-4 rounded-2xl border-4 transition-all duration-300 ${cGender === 'boy' ? 'border-blue-400 bg-blue-50/10 shadow-[0_0_20px_rgba(96,165,250,0.3)]' : 'border-white/10 bg-black/40 hover:border-white/20'}`}
                            >
                              <span className={`font-black tracking-widest uppercase ${cGender === 'boy' ? 'text-blue-400' : 'text-blue-100/50'}`}>Boy</span>
                            </motion.div>
                            {/* Girl Option */}
                            <motion.div
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => {
                                setCGender('girl');
                                setAnimatingGender('girl');
                                setTimeout(() => setDashboardTheme('girl'), 800);
                                setTimeout(() => setAnimatingGender(null), 1500);
                              }}
                              className={`flex-1 cursor-pointer flex flex-col items-center justify-center p-4 rounded-2xl border-4 transition-all duration-300 ${cGender === 'girl' ? 'border-pink-400 bg-pink-50/10 shadow-[0_0_20px_rgba(244,114,182,0.3)]' : 'border-white/10 bg-black/40 hover:border-white/20'}`}
                            >
                              <span className={`font-black tracking-widest uppercase ${cGender === 'girl' ? 'text-pink-400' : 'text-blue-100/50'}`}>Girl</span>
                            </motion.div>
                          </div>
                        </div>
                      )}

                      <motion.button 
                        type="submit" 
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 400, damping: 11 }}
                        className={`w-full ${themeBtn} text-white font-bold py-3 rounded-xl cursor-pointer transition-colors`}
                      >
                        Add Candidate
                      </motion.button>
                    </form>
                  </div>

                  {/* List */}
                  <div className={`${themeBg} backdrop-blur-2xl border ${themeBorder} p-8 rounded-[2rem] ${themeShadow} h-[600px] overflow-y-auto custom-scrollbar transition-all duration-700`}>
                    <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                      <Users className="w-5 h-5 text-zinc-400" /> Current Candidates ({election.candidates.length}{election.type === 'normal' ? '/10' : '/8'})
                    </h3>
                    <motion.div layout className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar animate-layout">
                      <AnimatePresence initial={false}>
                        {election.candidates.map(c => (
                          <motion.div 
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 350, damping: 12 }}
                            key={c.id} 
                            className={`p-4 rounded-xl border flex items-center justify-between gap-4 group ${c.gender === 'boy' ? 'bg-blue-950/30 border-blue-900/50' : c.gender === 'girl' ? 'bg-pink-950/30 border-pink-900/50' : 'bg-zinc-950 border-zinc-800'}`}
                          >
                            <div className="flex items-center gap-4">
                              <img src={c.logoDataUrl} alt="logo" className="w-12 h-12 rounded-full object-cover bg-zinc-800" />
                              <div className="flex-1">
                                <p className="font-bold text-white">{c.name}</p>
                                <p className="text-sm text-zinc-400 capitalize">{c.gender} Candidate</p>
                              </div>
                            </div>
                            <motion.button 
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleDeleteCandidate(c.id)}
                              className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                              title="Delete Candidate"
                            >
                              <Trash2 className="w-5 h-5" />
                            </motion.button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      {election.candidates.length === 0 && (
                        <p className="text-zinc-500 text-center py-8 border border-dashed border-zinc-800 rounded-xl bg-zinc-950/50">No candidates added yet.</p>
                      )}
                    </motion.div>
                  </div>
                </div>
              </div>
            )}

            {['boys_voting', 'girls_voting', 'voting_active'].includes(election.status) && (
              <div className="bg-zinc-900/40 border border-white/10 p-12 rounded-[2rem] text-center space-y-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] backdrop-blur-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-blue-500" />
                <div className="w-24 h-24 bg-zinc-800/50 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                  <div className="absolute inset-0 rounded-full animate-ping bg-blue-500/20" />
                  <Play className="w-10 h-10 text-white fill-current" />
                </div>
                <h2 className="text-3xl font-black text-white">Voting is Live!</h2>
                <p className="text-zinc-400 max-w-lg mx-auto">
                  {election.status === 'boys_voting' ? 'The boys are currently voting.' : election.status === 'girls_voting' ? 'The girls are currently voting.' : 'The general election is active.'} Please open the kiosk page on the voting machines.
                </p>
                <div className="pt-4 flex justify-center gap-4 relative z-10">
                  <motion.button 
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 11 }}
                    onClick={() => window.open('/kiosk', '_blank')} 
                    className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors shadow-lg cursor-pointer animate-pulse"
                  >
                    Open Kiosk Mode
                  </motion.button>
                </div>
              </div>
            )}

            {/* Danger Zone */}
            <div className="bg-red-950/10 border border-red-900/30 p-8 rounded-[2rem] shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] backdrop-blur-xl mt-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h3 className="text-xl font-bold text-red-400 mb-1">Danger & Archiving Zone</h3>
                  <p className="text-zinc-500 text-sm">Destructive actions and history management.</p>
                </div>
                <div className="flex flex-wrap gap-4">
                  {election.status === 'completed' && (
                    <motion.button 
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 400, damping: 11 }}
                      onClick={handleArchiveElection} 
                      className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl transition-colors flex items-center gap-2 font-medium shadow-md cursor-pointer text-sm"
                    >
                      <Archive className="w-4 h-4" /> Archive & Start New Year
                    </motion.button>
                  )}
                  {election.status !== 'completed' && (
                    <motion.button 
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 400, damping: 11 }}
                      onClick={handleStopElection} 
                      className="px-4 py-2 bg-zinc-800 hover:bg-red-500 hover:text-white rounded-xl transition border border-zinc-700 cursor-pointer text-sm font-semibold"
                    >
                      Stop Election Early
                    </motion.button>
                  )}
                  <motion.button 
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 11 }}
                    onClick={handleDeleteElection} 
                    className="px-4 py-2 bg-red-900/20 text-red-400 rounded-xl border border-red-900/50 hover:bg-red-600 hover:text-white hover:border-red-500 transition-colors font-medium cursor-pointer text-sm"
                  >
                    Delete Election Data
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmDialog?.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-black/80 border border-white/10 p-8 rounded-[2rem] max-w-md w-full shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-2xl relative overflow-hidden"
            >
              <h2 className="text-2xl font-bold text-white mb-4">{confirmDialog.title}</h2>
              <p className="text-zinc-300 mb-8 leading-relaxed">{confirmDialog.message}</p>
              <div className="flex gap-4 justify-end">
                <button 
                  onClick={() => setConfirmDialog(null)}
                  className="px-6 py-3 rounded-xl font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDialog.onConfirm}
                  className={`px-6 py-3 rounded-xl font-bold transition ${confirmDialog.confirmStyle}`}
                >
                  {confirmDialog.confirmText}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
