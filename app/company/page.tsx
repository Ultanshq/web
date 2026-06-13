'use client';
import { motion } from 'framer-motion';
import { Target, Shield } from 'lucide-react';

const stats = [
  { label: "Projects Done", value: "150+" },
  { label: "Security Audits", value: "85+" },
  { label: "Happy Clients", value: "40+" }
];

export default function CompanyPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="w-full space-y-16"
    >
      {/* 1. Header (Pusat) */}
      <header className="text-center flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
          About <span className="text-green-500">CipherTech</span>
        </h1>
        <p className="text-neutral-400 text-lg max-w-2xl leading-relaxed">
          Berdiri dengan misi untuk meretas ancaman sebelum mereka meretas Anda. CipherTech Solutions adalah mitra strategis dalam mengamankan infrastruktur digital modern dengan pendekatan berbasis riset dan metodologi keamanan global.
        </p>
      </header>
      
      {/* 2. Stats Section (Responsif) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="text-center p-8 bg-neutral-900 rounded-2xl border border-neutral-800">
            <div className="text-4xl font-black text-green-500 mb-2">{s.value}</div>
            <div className="text-xs text-neutral-500 uppercase tracking-widest font-bold">{s.label}</div>
          </div>
        ))}
      </div>

      {/* 3. Vision & Mission (Grid Responsif) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div whileHover={{ y: -5 }} className="flex gap-4 p-6 bg-neutral-900 border border-neutral-800 rounded-2xl">
          <Target className="w-10 h-10 text-green-500 shrink-0" />
          <div>
            <h3 className="text-xl font-bold mb-2">Visi Kami</h3>
            <p className="text-neutral-400 text-sm">Menjadi referensi utama dalam standar keamanan siber di Indonesia dan Asia Tenggara pada tahun 2030.</p>
          </div>
        </motion.div>
        
        <motion.div whileHover={{ y: -5 }} className="flex gap-4 p-6 bg-neutral-900 border border-neutral-800 rounded-2xl">
          <Shield className="w-10 h-8 text-green-500 shrink-0" />
          <div>
            <h3 className="text-xl font-bold mb-2">Misi Kami</h3>
            <p className="text-neutral-400 text-sm">Menyediakan solusi keamanan yang resilien, transparan, dan mampu beradaptasi dengan perkembangan ancaman siber terkini.</p>
          </div>
        </motion.div>
      </div>
      
      {/* 4. Core Team */}
      <div className="border-t border-neutral-800 pt-16 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Core Team</h2>
        <div className="flex justify-center gap-6">
          {["CEO", "CTO", "DEV"].map((role) => (
            <div key={role} className="w-20 h-20 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center text-green-500 font-bold hover:border-green-500 transition-colors">
              {role}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}