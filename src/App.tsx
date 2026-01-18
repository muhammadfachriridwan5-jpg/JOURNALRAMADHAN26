import React, { useState, useEffect } from 'react';

// --- BAGIAN 1: IKON (Ditanam langsung agar tidak perlu install library) ---
const Icons = {
  Moon: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
  ),
  BookOpen: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
  ),
  CheckCircle: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
  ),
  PenTool: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>
  ),
  Calendar: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
  ),
  Printer: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>
  ),
  Heart: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
  ),
  Star: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  ),
  ChevronLeft: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m15 18-6-6 6-6"/></svg>
  ),
  ChevronRight: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
  ),
  Droplets: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>
  ),
  Utensils: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>
  ),
  Zap: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
  ),
  Sparkles: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M9 5H5"/><path d="M3 7.502h4"/><path d="M7.498 7.502v4"/></svg>
  ),
  Gift: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>
  ),
  List: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>
  ),
  User: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  MapPin: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  Phone: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
  ),
  Coffee: ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><line x1="6" x2="6" y1="2" y2="4"/></svg>
  ),
};

export default function RamadhanPlanner() {
  const [activeTab, setActiveTab] = useState('cover');
  const [currentDay, setCurrentDay] = useState(1);
  const [showPrintMode, setShowPrintMode] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [randomQuote, setRandomQuote] = useState('');
  
  // --- BAGIAN BARU: INJEKSI WARNA OTOMATIS ---
  // Kode ini memastikan warna muncul meskipun Anda tidak mengedit index.html
  useEffect(() => {
    // Cek apakah Tailwind sudah ada
    if (!document.querySelector('script[src*="tailwindcss"]')) {
      const script = document.createElement('script');
      script.src = "https://cdn.tailwindcss.com";
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  // Database Quotes & Motivasi
  const quotes = [
    "Lelahmu saat ibadah akan hilang, tapi pahalanya akan kekal.",
    "Ramadhan itu bukan hanya menahan lapar, tapi menahan ego.",
    "Jangan sampai puasa cuma dapat lapar dan haus. Yuk, jaga hati.",
    "Allah melihat usahamu, bukan kesempurnaanmu. Teruslah berjuang.",
    "Sujud itu indah, kamu berbisik ke bumi tapi didengar di langit.",
    "Mungkin ini Ramadhan terakhir kita. Lakukan yang terbaik.",
    "Jarak terdekat masalahmu dengan solusinya adalah jarak keningmu dengan sajadah.",
    "Dunia ini cuma sebentar, akhirat selamanya. Prioritaskan yang abadi.",
    "Al-Quran yang berdebu adalah cerminan hati yang mulai kaku.",
    "Tuhan tidak menuntutmu berlari, Dia hanya memintamu untuk tidak berhenti melangkah kepada-Nya."
  ];

  // State untuk menyimpan data user
  const [userData, setUserData] = useState({
    // Profil (Page 2)
    name: '',
    ttl: '',
    address: '',
    phone: '',
    motto: '',
    goals: '',
    
    // Intro (Page 5 & 13)
    listDoa: '',
    kebiasaanBuruk: '',
    kebiasaanBaik: '',
    komitmen: '',

    // Target (Page 15)
    quranTarget: '1', 
    
    // Tracker (Page 12)
    utangPuasa: [], // Array tanggal yang bolong

    // Daily Logs (Page 17-52)
    dailyLogs: {},
    
    // Checklist Sunnah Umum
    checklist: {
      tarawih: false,
      sedekah: false,
      itikaf: false,
      tahajud: false,
      duha: false
    },
    
    // Refleksi (Page 28, 34, 40)
    reflections: {
      start: '',
      mid: '',
      end: ''
    },

    // Idul Fitri & Syawal (Page 55 & 58)
    eidSunnah: {
      mandi: false,
      pakaian: false,
      makan: false,
      takbir: false,
      tahniah: false,
      jalan: false
    },
    syawalFasting: [false, false, false, false, false, false]
  });

  useEffect(() => {
    const saved = localStorage.getItem('ramadhanPlannerComplete');
    if (saved) {
      setUserData(JSON.parse(saved));
    }
    shuffleQuote();
  }, []);

  useEffect(() => {
    localStorage.setItem('ramadhanPlannerComplete', JSON.stringify(userData));
  }, [userData]);

  const shuffleQuote = () => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    setRandomQuote(random);
  };

  const changeTab = (tab) => {
    if (tab === activeTab) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveTab(tab);
      setAnimating(false);
    }, 300);
  };

  const updateDailyLog = (day, field, value) => {
    setUserData(prev => ({
      ...prev,
      dailyLogs: {
        ...prev.dailyLogs,
        [day]: {
          ...prev.dailyLogs[day],
          [field]: value
        }
      }
    }));
  };

  const toggleUtangPuasa = (day) => {
    setUserData(prev => {
      const current = prev.utangPuasa || [];
      if (current.includes(day)) {
        return { ...prev, utangPuasa: current.filter(d => d !== day) };
      } else {
        return { ...prev, utangPuasa: [...current, day] };
      }
    });
  };

  const handlePrint = () => {
    setShowPrintMode(true);
    setTimeout(() => {
      window.print();
      setShowPrintMode(false);
    }, 100);
  };

  // --- Components ---

  const CoverSection = () => (
    <div className="h-full flex flex-col space-y-6 overflow-y-auto custom-scrollbar pr-2">
      {/* Cover Header */}
      <div className="flex-shrink-0 flex flex-col items-center justify-center text-center p-6 sm:p-8 border-4 border-double border-blue-200/30 rounded-xl bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white shadow-inner relative overflow-hidden group min-h-[40%]">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl"></div>
         </div>
         <Icons.Moon size={50} className="text-yellow-300 mb-4 drop-shadow-[0_0_15px_rgba(253,224,71,0.5)]" />
         <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-wider mb-2">RAMADHAN</h1>
         <h2 className="text-xl sm:text-2xl font-light tracking-[0.4em] text-blue-200 uppercase">Journal</h2>
         <p className="mt-4 text-sm sm:text-lg text-blue-300 font-mono">1447 H / 2026 M</p>
      </div>

      {/* About Me Section (Page 2 PDF) */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100 flex-grow">
         <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2 border-b pb-2">
            <Icons.User size={20} /> About Me
         </h3>
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
               <label className="text-[10px] uppercase font-bold text-slate-400">Nama Lengkap</label>
               <input type="text" className="w-full border-b border-blue-200 py-1 focus:outline-none focus:border-blue-500 text-blue-900" 
                  value={userData.name} onChange={(e) => setUserData({...userData, name: e.target.value})} placeholder="..." />
            </div>
            <div className="space-y-1">
               <label className="text-[10px] uppercase font-bold text-slate-400">TTL</label>
               <input type="text" className="w-full border-b border-blue-200 py-1 focus:outline-none focus:border-blue-500 text-blue-900" 
                  value={userData.ttl} onChange={(e) => setUserData({...userData, ttl: e.target.value})} placeholder="..." />
            </div>
            <div className="space-y-1 sm:col-span-2">
               <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1"><Icons.MapPin size={10}/> Alamat</label>
               <input type="text" className="w-full border-b border-blue-200 py-1 focus:outline-none focus:border-blue-500 text-blue-900" 
                  value={userData.address} onChange={(e) => setUserData({...userData, address: e.target.value})} placeholder="..." />
            </div>
            <div className="space-y-1">
               <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1"><Icons.Phone size={10}/> Phone</label>
               <input type="text" className="w-full border-b border-blue-200 py-1 focus:outline-none focus:border-blue-500 text-blue-900" 
                  value={userData.phone} onChange={(e) => setUserData({...userData, phone: e.target.value})} placeholder="..." />
            </div>
             <div className="space-y-1">
               <label className="text-[10px] uppercase font-bold text-slate-400">Motto</label>
               <input type="text" className="w-full border-b border-blue-200 py-1 focus:outline-none focus:border-blue-500 text-blue-900" 
                  value={userData.motto} onChange={(e) => setUserData({...userData, motto: e.target.value})} placeholder="..." />
            </div>
         </div>
      </div>
    </div>
  );

  const IntroSection = () => (
    <div className="h-full flex flex-col space-y-6 overflow-y-auto pr-2 custom-scrollbar">
      {/* Intro Narrative (Page 4 PDF) */}
      <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
        <h3 className="text-xl font-bold text-blue-900 mb-2">Sebenarnya siapa yang kita cari?</h3>
        <p className="text-sm text-slate-600 leading-relaxed text-justify">
          Hai, kamu yang sedang memegang planner ini. Kita sama, kan? Sama-sama manusia yang penuh retak dan luka. 
          Aku tidak mau Ramadanmu tahun ini cuma lewat jadi rutinitas 'pindah jam makan'. Aku mau kita beneran pulang. 
          Pulang ke diri kita yang asli, pulang ke pelukan Tuhan.
        </p>
      </div>

      {/* Komitmen (Page 13 PDF) */}
      <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100 space-y-4">
         <h3 className="font-bold text-blue-900 flex items-center gap-2"><Icons.Heart size={18} className="text-pink-500"/> Komitmen Ramadhan</h3>
         
         <div>
            <label className="text-xs font-bold text-slate-500 block mb-1">Kebiasaan yang ingin dikurangi?</label>
            <input type="text" className="w-full bg-slate-50 p-2 rounded text-sm border border-slate-200 focus:border-blue-400 focus:outline-none"
               value={userData.kebiasaanBuruk} onChange={(e) => setUserData({...userData, kebiasaanBuruk: e.target.value})} placeholder="Contoh: Ghibah, Marah-marah..." />
         </div>
         <div>
            <label className="text-xs font-bold text-slate-500 block mb-1">Hal yang ingin dijaga?</label>
            <input type="text" className="w-full bg-slate-50 p-2 rounded text-sm border border-slate-200 focus:border-blue-400 focus:outline-none"
               value={userData.kebiasaanBaik} onChange={(e) => setUserData({...userData, kebiasaanBaik: e.target.value})} placeholder="Contoh: Shalat tepat waktu..." />
         </div>
      </div>

      {/* List Doa (Page 5 PDF) */}
      <div className="bg-gradient-to-br from-indigo-600 to-blue-800 p-6 rounded-xl shadow-xl text-white flex-grow">
         <h3 className="font-bold text-lg mb-1 flex items-center gap-2"><Icons.List size={18} className="text-yellow-300"/> List Doa Mustajab</h3>
         <p className="text-xs text-blue-200 mb-4 italic">Langitkan di waktu mustajab (Saat berbuka, Sahur, Sujud).</p>
         <textarea 
            className="w-full h-full min-h-[150px] bg-white/10 rounded-lg border border-white/20 p-4 text-sm text-white placeholder-blue-300 focus:outline-none focus:bg-white/20 transition-colors resize-none"
            placeholder="Tuliskan semua hajat dan impianmu di sini..."
            value={userData.listDoa}
            onChange={(e) => setUserData({...userData, listDoa: e.target.value})}
         />
      </div>
    </div>
  );

  const TargetSection = () => {
    const pagesPerJuz = 20;
    const targetJuz = parseInt(userData.quranTarget) || 1;
    const pagesPerDay = targetJuz * pagesPerJuz;
    
    // Utang Puasa count
    const missedDays = userData.utangPuasa?.length || 0;

    return (
      <div className="h-full flex flex-col space-y-6 overflow-y-auto pr-2 custom-scrollbar">
        {/* Quran Tracker (Page 15 PDF) */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-slate-100 flex-shrink-0">
          <div className="bg-blue-900 p-6 text-white text-center relative">
            <Icons.BookOpen size={32} className="mx-auto mb-2 text-blue-300" />
            <h2 className="text-2xl font-bold">Quran Tracker</h2>
            <div className="flex justify-center mt-4 bg-blue-800/50 inline-flex rounded-lg p-1">
               {[0.5, 1, 2, 3].map(val => (
                 <button key={val} onClick={() => setUserData({...userData, quranTarget: val})}
                   className={`px-3 py-1 rounded text-xs font-bold transition-all ${parseFloat(userData.quranTarget) === val ? 'bg-yellow-400 text-blue-900' : 'text-blue-200 hover:text-white'}`}>
                   {val} Juz
                 </button>
               ))}
            </div>
            <p className="mt-2 text-xs text-blue-200">Target: {pagesPerDay} Halaman / Hari</p>
          </div>
          <div className="p-4 grid grid-cols-6 sm:grid-cols-10 gap-2">
             {[...Array(30)].map((_, i) => (
                <button key={i} onClick={() => {
                    const k = `juz_${i+1}`; 
                    setUserData(p => ({...p, checklist: {...p.checklist, [k]: !p.checklist[k]}}));
                }} 
                className={`aspect-square rounded flex items-center justify-center text-xs font-bold border transition-colors ${userData.checklist[`juz_${i+1}`] ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-400 border-slate-100'}`}>
                   {i+1}
                </button>
             ))}
          </div>
        </div>

        {/* Utang Puasa (Page 12 PDF) */}
        <div className="bg-rose-50 rounded-xl p-6 border border-rose-100 shadow-sm flex-grow">
           <div className="flex justify-between items-start mb-4">
              <div>
                 <h3 className="text-xl font-bold text-rose-900 flex items-center gap-2"><Icons.Coffee size={20}/> Utang Puasa</h3>
                 <p className="text-xs text-rose-700 mt-1">Tandai hari jika kamu berhalangan/tidak puasa.</p>
              </div>
              <div className="bg-white px-3 py-1 rounded-lg border border-rose-200 shadow-sm">
                 <span className="text-2xl font-bold text-rose-600">{missedDays}</span> <span className="text-xs text-rose-400 font-bold">HARI</span>
              </div>
           </div>
           
           <div className="grid grid-cols-7 gap-2">
              {[...Array(30)].map((_, i) => {
                 const day = i + 1;
                 const isMissed = (userData.utangPuasa || []).includes(day);
                 return (
                    <button key={i} onClick={() => toggleUtangPuasa(day)}
                       className={`aspect-square rounded-lg flex items-center justify-center font-bold text-sm transition-all ${isMissed ? 'bg-rose-500 text-white shadow-inner' : 'bg-white text-slate-300 border border-slate-200 hover:border-rose-300'}`}>
                       {day}
                    </button>
                 )
              })}
           </div>
           <p className="text-[10px] text-rose-500/70 mt-4 italic text-center">*Ingat untuk menggantinya (Qadha) setelah Ramadhan.</p>
        </div>
      </div>
    );
  };

  const DailyPlanner = () => {
    const data = userData.dailyLogs[currentDay] || {};
    const prayers = ['Subuh', 'Dzuhur', 'Ashar', 'Maghrib', 'Isya'];

    return (
      <div className="h-full flex flex-col space-y-4">
        {/* Quote Banner */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl p-3 sm:p-4 text-white shadow-md flex justify-between items-center gap-4 shrink-0">
           <div className="flex items-start gap-2 sm:gap-3">
             <Icons.Sparkles size={18} className="mt-1 shrink-0 text-yellow-300" />
             <p className="text-xs sm:text-sm font-medium leading-tight italic">"{randomQuote}"</p>
           </div>
           <button onClick={shuffleQuote} className="shrink-0 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors" title="Quote Baru">
             <Icons.Zap size={14} className="text-yellow-200" />
           </button>
        </div>

        {/* Day Navigation */}
        <div className="flex items-center justify-between bg-white p-2 sm:p-3 rounded-xl shadow-sm border border-slate-100 shrink-0 sticky top-0 z-10">
          <button onClick={() => setCurrentDay(c => Math.max(1, c - 1))} disabled={currentDay === 1} className="p-2 hover:bg-slate-50 rounded-lg text-blue-600 disabled:opacity-30"><Icons.ChevronLeft size={20} /></button>
          <div className="text-center">
            <h2 className="text-lg sm:text-xl font-bold text-blue-900">Ramadhan Day {currentDay}</h2>
            <div className="flex gap-1 justify-center mt-1">
               {[...Array(3)].map((_,i) => <div key={i} className="w-1 h-1 rounded-full bg-blue-300"></div>)}
            </div>
          </div>
          <button onClick={() => setCurrentDay(c => Math.min(30, c + 1))} disabled={currentDay === 30} className="p-2 hover:bg-slate-50 rounded-lg text-blue-600 disabled:opacity-30"><Icons.ChevronRight size={20} /></button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-grow overflow-y-auto custom-scrollbar pr-1 space-y-4 pb-20 sm:pb-4">
           {/* Shalat Tracker */}
           <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="bg-slate-50 px-4 py-2 border-b border-slate-100 flex justify-between items-center">
                 <h3 className="font-bold text-blue-800 text-xs sm:text-sm">Ibadah Wajib</h3>
                 <div className="flex gap-2 text-[8px] uppercase font-bold text-slate-400"><span>Qob</span><span>Wajib</span><span>Bad</span></div>
              </div>
              <div className="divide-y divide-slate-50">
                {prayers.map((prayer) => (
                   <div key={prayer} className="grid grid-cols-[1fr_auto_auto_auto] gap-3 px-4 py-2 items-center">
                      <span className="font-semibold text-slate-700 text-sm">{prayer}</span>
                      <input type="checkbox" className="w-4 h-4 accent-blue-600" checked={data[`${prayer}_qobliyah`] || false} onChange={(e) => updateDailyLog(currentDay, `${prayer}_qobliyah`, e.target.checked)}/>
                      <button onClick={() => updateDailyLog(currentDay, `${prayer}_wajib`, !data[`${prayer}_wajib`])} className={`w-12 py-1 rounded text-[10px] font-bold ${data[`${prayer}_wajib`] ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>{data[`${prayer}_wajib`] ? 'OK' : '-'}</button>
                      {['Subuh', 'Ashar'].includes(prayer) ? <div className="w-4 text-center">-</div> : <input type="checkbox" className="w-4 h-4 accent-blue-600" checked={data[`${prayer}_badiyah`] || false} onChange={(e) => updateDailyLog(currentDay, `${prayer}_badiyah`, e.target.checked)}/>}
                   </div>
                ))}
              </div>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Sunnah */}
              <div className="bg-blue-600 rounded-xl shadow p-4 text-white">
                 <h3 className="font-bold mb-3 flex items-center gap-2 text-sm border-b border-white/20 pb-2"><Icons.Star size={14} className="text-yellow-300 fill-yellow-300"/> SUNNAH</h3>
                 {['Tahajud', 'Dhuha', 'Tilawah', 'Sedekah'].map(item => (
                    <label key={item} className="flex items-center gap-3 cursor-pointer py-1">
                       <div className={`w-4 h-4 rounded border flex items-center justify-center ${data[`sunnah_${item}`] ? 'bg-white text-blue-600' : 'border-white/50'}`}>{data[`sunnah_${item}`] && <Icons.CheckCircle size={10} />}</div>
                       <input type="checkbox" className="hidden" checked={data[`sunnah_${item}`] || false} onChange={(e) => updateDailyLog(currentDay, `sunnah_${item}`, e.target.checked)}/>
                       <span className="text-sm">{item}</span>
                    </label>
                 ))}
              </div>
              
              {/* Makan Minum */}
              <div className="bg-white rounded-xl shadow border border-slate-100 p-4">
                 <h3 className="font-bold text-slate-700 mb-3 text-sm flex items-center gap-2"><Icons.Utensils size={14}/> NUTRISI</h3>
                 <div className="space-y-2">
                    <input type="text" className="w-full bg-slate-50 border-none rounded px-2 py-1 text-sm placeholder-slate-400" value={data.sahur || ''} onChange={(e) => updateDailyLog(currentDay, 'sahur', e.target.value)} placeholder="Menu Sahur"/>
                    <input type="text" className="w-full bg-slate-50 border-none rounded px-2 py-1 text-sm placeholder-slate-400" value={data.iftar || ''} onChange={(e) => updateDailyLog(currentDay, 'iftar', e.target.value)} placeholder="Menu Iftar"/>
                    <div className="flex gap-1 pt-1 justify-between">
                       {[1,2,3,4,5,6,7,8].map(g => (
                          <button key={g} onClick={() => updateDailyLog(currentDay, 'water', g)} className={`h-6 flex-1 rounded-sm ${data.water >= g ? 'bg-blue-400' : 'bg-slate-100'}`}/>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
           
           {/* Catatan */}
           <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-100">
               <h3 className="font-bold text-yellow-800 text-sm mb-2 flex gap-2"><Icons.PenTool size={14}/> Jurnal Syukur & Evaluasi</h3>
               <textarea className="w-full bg-transparent border-none text-sm text-yellow-900 resize-none focus:ring-0 placeholder-yellow-800/30" rows="3" 
                  placeholder="Apa yang kamu pelajari hari ini?" value={data.syukur || ''} onChange={(e) => updateDailyLog(currentDay, 'syukur', e.target.value)} 
                  style={{backgroundImage: 'linear-gradient(transparent 95%, #fde047 95%)', backgroundSize: '100% 1.5rem', lineHeight: '1.5rem'}}/>
           </div>
        </div>
      </div>
    );
  };

  const ReflectionPage = () => (
    <div className="h-full flex flex-col space-y-6 overflow-y-auto custom-scrollbar pr-2 pb-20 sm:pb-4">
       <div className="bg-indigo-900 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-800 rounded-full translate-x-10 -translate-y-10 blur-2xl"></div>
          <h2 className="text-2xl font-bold relative z-10">Muhasabah & Evaluasi</h2>
          <p className="text-indigo-200 text-sm relative z-10">"Jangan biarkan Ramadhan pergi tanpa membawa perubahan."</p>
       </div>

       {[
          {id: 'start', title: '10 Hari Pertama', sub: 'Fase Rahmat', desc: 'Fase adaptasi. Apakah fisik mulai lelah tapi hati semangat?'},
          {id: 'mid', title: '10 Hari Kedua', sub: 'Fase Maghfirah', desc: 'Jangan kasih kendor. Luruskan niat lagi.'},
          {id: 'end', title: '10 Hari Terakhir', sub: 'Itqun Minan Nar', desc: 'Garis finish sudah dekat. Kejar Lailatul Qadar.'}
       ].map(phase => (
          <div key={phase.id} className="bg-white p-5 rounded-xl border-l-4 border-indigo-500 shadow-sm">
             <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-slate-800">{phase.title}</h3>
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full font-bold uppercase">{phase.sub}</span>
             </div>
             <p className="text-xs text-slate-500 mb-3 italic">{phase.desc}</p>
             <textarea className="w-full bg-slate-50 border-slate-100 rounded-lg text-sm p-3 min-h-[100px] focus:outline-none focus:border-indigo-300 border"
                placeholder="Tulis refleksi hatimu..." value={userData.reflections[phase.id]} 
                onChange={(e) => setUserData({...userData, reflections: {...userData.reflections, [phase.id]: e.target.value}})} />
          </div>
       ))}
    </div>
  );

  const EidSection = () => {
      // (Page 55 & 57 & 58 PDF)
      const sunnahs = [
          {key: 'mandi', label: 'Mandi sebelum Shalat Id'},
          {key: 'pakaian', label: 'Pakai Pakaian Terbaik & Wangi'},
          {key: 'makan', label: 'Makan sebelum Shalat Id'},
          {key: 'takbir', label: 'Memperbanyak Takbir'},
          {key: 'tahniah', label: 'Ucapkan Selamat (Taqabbalallahu...)'},
          {key: 'jalan', label: 'Ambil Jalan Berbeda saat Pulang'}
      ];

      return (
          <div className="h-full flex flex-col space-y-6 overflow-y-auto custom-scrollbar pr-2 pb-20 sm:pb-4">
              {/* Header Idul Fitri */}
              <div className="bg-emerald-600 text-white p-6 rounded-xl shadow-lg text-center relative overflow-hidden shrink-0">
                  <Icons.Gift size={40} className="mx-auto mb-2 text-yellow-300 animate-bounce" />
                  <h2 className="text-3xl font-bold font-serif">Idul Fitri & Syawal</h2>
                  <p className="text-emerald-100 text-sm">Taqabbalallahu Minna Wa Minkum</p>
              </div>

              {/* 6 Sunnah Idul Fitri (Page 55) */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><Icons.Star size={18} className="text-yellow-400 fill-yellow-400"/> 6 Sunnah Idul Fitri</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {sunnahs.map(item => (
                          <div key={item.key} onClick={() => setUserData(p => ({...p, eidSunnah: {...p.eidSunnah, [item.key]: !p.eidSunnah[item.key]}}))}
                             className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${userData.eidSunnah[item.key] ? 'bg-emerald-50 border-emerald-500' : 'bg-slate-50 border-slate-100'}`}>
                             <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${userData.eidSunnah[item.key] ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300'}`}>
                                 {userData.eidSunnah[item.key] && <Icons.CheckCircle size={12}/>}
                             </div>
                             <span className="text-sm font-medium text-slate-700">{item.label}</span>
                          </div>
                      ))}
                  </div>
              </div>

              {/* Puasa Syawal (Page 58) */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-5 text-white">
                  <h3 className="font-bold mb-2 flex items-center gap-2">Puasa Syawal (6 Hari)</h3>
                  <p className="text-xs text-blue-100 mb-4">"Siapa yang puasa Ramadhan kemudian berpuasa 6 hari di bulan Syawal, maka dia seperti berpuasa setahun penuh." (HR. Muslim)</p>
                  <div className="flex justify-between gap-2">
                      {[0,1,2,3,4,5].map(idx => (
                          <button key={idx} onClick={() => {
                              const newSyawal = [...userData.syawalFasting];
                              newSyawal[idx] = !newSyawal[idx];
                              setUserData({...userData, syawalFasting: newSyawal});
                          }} className={`h-12 flex-1 rounded-lg border-2 border-white/30 flex items-center justify-center transition-all ${userData.syawalFasting[idx] ? 'bg-yellow-400 border-yellow-400 text-blue-900 scale-110 shadow-lg' : 'bg-white/10 hover:bg-white/20'}`}>
                              <span className="font-bold">{idx+1}</span>
                          </button>
                      ))}
                  </div>
              </div>

              {/* Farewell Message (Page 57) */}
              <div className="bg-slate-100 rounded-xl p-6 border-l-4 border-slate-400 italic text-slate-600 text-sm leading-relaxed text-justify">
                  "Ramadan mungkin sudah berakhir, tapi hubunganmu dengan-Nya jangan sampai ikut selesai. 
                  Sampai jumpa di Ramadan berikutnya semoga Allah beri umur panjang, dalam keadaan yang lebih kuat, 
                  lebih tenang, dan lebih dicintai-Nya."
              </div>
          </div>
      );
  };

  return (
    <div className={`
      min-h-[100dvh] bg-slate-200/50 text-slate-800 font-sans selection:bg-yellow-200 selection:text-yellow-900 
      flex items-center justify-center sm:py-4 print:bg-white print:p-0
    `} style={{fontFamily: 'sans-serif'}}>
      
      <div className={`
        relative bg-white shadow-2xl overflow-hidden transition-all duration-500
        w-full h-[100dvh] sm:h-auto sm:w-[210mm] sm:min-h-[297mm] sm:rounded-lg sm:aspect-[210/297]
        flex flex-col print:shadow-none print:w-full print:h-auto print:min-h-0 print:block
      `}>
        
        {/* Helper Text for Desktop */}
        {!showPrintMode && (
          <div className="hidden sm:block absolute top-4 right-4 z-50 group">
             <div className="bg-slate-800 text-white text-[10px] px-3 py-1 rounded-full shadow-lg opacity-30 group-hover:opacity-100 transition-opacity cursor-default">A4 View</div>
          </div>
        )}

        {/* Content Area */}
        <div className={`flex-grow p-4 sm:p-8 md:p-12 relative print:p-0 ${animating ? 'opacity-50 scale-95' : 'opacity-100 scale-100'} transition-all duration-300 ease-out flex flex-col`}>
          {activeTab === 'cover' && <CoverSection />}
          {activeTab === 'intro' && <IntroSection />}
          {activeTab === 'target' && <TargetSection />}
          {activeTab === 'daily' && <DailyPlanner />}
          {activeTab === 'reflection' && <ReflectionPage />}
          {activeTab === 'eid' && <EidSection />}
        </div>

        {/* Bottom Navigation */}
        {!showPrintMode && (
          <div className="fixed sm:absolute bottom-0 sm:bottom-6 left-0 w-full flex justify-center px-0 sm:px-4 print:hidden z-50">
            <div className="
              w-full sm:w-auto bg-white/95 sm:bg-slate-900/90 backdrop-blur-xl 
              text-slate-500 sm:text-slate-300 px-2 py-3 sm:px-3 sm:py-2 
              sm:rounded-2xl shadow-[0_-5px_15px_rgba(0,0,0,0.1)] sm:shadow-2xl 
              flex items-center justify-around sm:gap-1 border-t sm:border sm:border-white/10
            ">
              {[
                { id: 'cover', icon: Icons.Moon, label: 'Cover' },
                { id: 'intro', icon: Icons.Heart, label: 'Intro' },
                { id: 'target', icon: Icons.BookOpen, label: 'Target' },
                { id: 'daily', icon: Icons.Calendar, label: 'Harian' },
                { id: 'reflection', icon: Icons.PenTool, label: 'Refleksi' },
                { id: 'eid', icon: Icons.Gift, label: 'Syawal' },
              ].map(tab => (
                <button key={tab.id} onClick={() => changeTab(tab.id)}
                  className={`relative p-2 sm:px-4 sm:py-2 rounded-lg flex flex-col items-center gap-1 transition-all duration-300 flex-1 sm:flex-none
                    ${activeTab === tab.id ? 'text-blue-600 sm:text-white -translate-y-1 sm:bg-white/10' : 'hover:bg-slate-100 sm:hover:bg-white/5'}`}>
                  <tab.icon size={20} className={activeTab === tab.id ? 'fill-current sm:text-yellow-400' : ''} />
                  <span className="text-[9px] font-bold uppercase tracking-wider">{tab.label}</span>
                  {activeTab === tab.id && <span className="absolute -top-3 sm:-bottom-1 w-8 sm:w-1 h-1 bg-blue-600 sm:bg-yellow-400 rounded-full"></span>}
                </button>
              ))}
              
              <div className="w-px h-8 bg-slate-200 sm:bg-white/10 mx-1 hidden sm:block"></div>
              
              <button onClick={handlePrint} className="hidden sm:flex px-3 py-2 rounded-xl flex-col items-center gap-1 text-sky-400 hover:text-white hover:bg-sky-500/20 transition-all">
                <Icons.Printer size={20} /> <span className="text-[9px] font-bold uppercase">Print</span>
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 20px; }
        @media print {
          @page { size: A4; margin: 0; }
          body { background: white; -webkit-print-color-adjust: exact; padding: 0 !important; }
          .print\\:hidden { display: none !important; }
          .print\\:block { display: block !important; }
        }
      `}</style>
    </div>
  );
}