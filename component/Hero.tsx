'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, Lock, ChevronDown, Server, Code, Database, Terminal, Quote } from 'lucide-react';

export default function Home() {
  const [comments, setComments] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('myComments');
    if (saved) setComments(JSON.parse(saved));
  }, []);

  const addComment = () => {
    if (input.trim()) {
      const newComments = [...comments, input];
      setComments(newComments);
      localStorage.setItem('myComments', JSON.stringify(newComments));
      setInput('');
    }
  };

  const faqData = [
    { q: "Apa itu VAPT?", a: "Vulnerability Assessment and Penetration Testing adalah metode untuk menguji celah keamanan sistem Anda." },
    { q: "Berapa lama proses audit?", a: "Tergantung skala infrastruktur, biasanya memakan waktu 2 hingga 4 minggu." },
    { q: "Apakah bisa konsultasi via remote?", a: "Tentu, kami menyediakan layanan konsultasi global menggunakan VPN terenkripsi." }
  ];

  return (
    <main className="min-h-screen bg-black text-white space-y-32 pb-20">
      
      {/* 1. HERO SECTION */}
<motion.section 
  className="text-center pt-20" 
  initial={{ opacity: 0 }} 
  animate={{ opacity: 1 }}
>
  {/* Animasi Judul dengan efek pop-in */}
  <motion.h1 
    className="text-8xl font-black mb-8 tracking-tighter"
    initial={{ y: 50, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    DEFEND YOUR <span className="text-green-500">DIGITAL FRONTIER</span>
  </motion.h1>

  {/* Animasi Deskripsi Huruf demi Huruf */}
  <div className="text-2xl text-neutral-400 max-w-3xl mx-auto mb-10 overflow-hidden">
    {"CipherTech memberikan perlindungan siber tingkat lanjut untuk perusahaan yang tidak kompromi terhadap keamanan data.".split("").map((char, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: i * 0.03, duration: 0.1 }}
      >
        {char}
      </motion.span>
    ))}
  </div>

  <div className="flex justify-center gap-4">
    {/* Tombol tetap dengan transisi hover */}
    <motion.a 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      href="mailto:sultaniskhaqriyadi@gmail.com?subject=Konsultasi Keamanan Siber"
      className="bg-green-600 px-10 py-4 rounded-full font-bold hover:bg-green-500 transition-all"
    >
      Get Started
    </motion.a>
    {/* ... tombol lainnya */}
  </div>
</motion.section>

      {/* 2. STATS SECTION */}
<section id="stats-section" className="grid grid-cols-4 gap-6 px-16">
  {[ 
    {title: "Threats Blocked", val: "5M+"}, 
    {title: "Clients", val: "40+"}, 
    {title: "Uptime", val: "99.9%"}, 
    {title: "Experts", val: "15+"} 
  ].map((stat, i) => (
    <motion.div 
      key={i} 
      // Tambahkan properti whileHover untuk efek zoom-out
      whileHover={{ scale: 0.95 }} 
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="p-8 border border-neutral-800 rounded-2xl text-center bg-neutral-900/50 cursor-pointer"
    >
      <h3 className="text-5xl font-black text-green-500 mb-2">{stat.val}</h3>
      <p className="text-neutral-400 font-bold uppercase tracking-widest">{stat.title}</p>
    </motion.div>
  ))}
</section>

      {/* 3. TECH STACK */}
      <section className="px-16">
        <h2 className="text-4xl font-bold mb-12 text-center">Our Tech Arsenal</h2>
        <div className="grid grid-cols-3 gap-8">
          {[ {icon: <Code />, title: "Web Security"}, {icon: <Database />, title: "Database Hardening"}, {icon: <Server />, title: "Cloud Infra"}, {icon: <Terminal />, title: "Linux Security"}, {icon: <Lock />, title: "Encryption"}, {icon: <Zap />, title: "Network Audit"} ].map((item, i) => (
            <div key={i} className="p-6 border border-neutral-800 rounded-xl hover:border-green-500 transition-all flex items-center gap-4">
              <div className="text-green-500">{item.icon}</div>
              <span className="text-xl font-bold">{item.title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FAQ SECTION */}
      <section className="px-16 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
        {faqData.map((item, i) => (
          <div key={i} className="mb-4 border-b border-neutral-800 pb-4">
            <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex justify-between items-center text-left text-xl font-bold py-4">
              {item.q} <ChevronDown />
            </button>
            {openFaq === i && <p className="text-neutral-400">{item.a}</p>}
          </div>
        ))}
      </section>

      {/* 5. COMMENT SECTION */}
      <section className="px-16 bg-neutral-900 p-16 rounded-3xl mx-16 border border-neutral-800">
        <h2 className="text-4xl font-bold mb-8">Client Testimonials</h2>
        <div className="flex gap-4 mb-8">
          <input 
            value={input} onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-black p-4 rounded-xl border border-neutral-700 focus:border-green-500 outline-none"
            placeholder="Bagikan pengalaman Anda..."
          />
          <button onClick={addComment} className="bg-green-600 px-8 py-4 rounded-xl font-bold hover:bg-green-500">Post Review</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <AnimatePresence>
            {comments.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-6 bg-black rounded-xl border border-neutral-800 flex gap-4">
                <Quote className="text-green-500 shrink-0" />
                <p>{c}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}