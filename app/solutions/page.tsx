'use client';
import { Shield, Zap, Database, CheckCircle, BarChart, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const solutions = [
  { title: "Zero-Trust Infrastructure", desc: "Membangun jaringan di mana setiap akses diverifikasi.", icon: <Shield size={28} className="text-green-500" /> },
  { title: "High-Performance Routing", desc: "Optimalisasi topologi jaringan dengan latensi minimal.", icon: <Zap size={28} className="text-green-500" /> },
  { title: "Cloud & On-Premise Integration", desc: "Menghubungkan infrastruktur lokal dengan keamanan enkripsi.", icon: <Database size={28} className="text-green-500" /> }
];

export default function SolutionsPage() {
  return (
    <div className="max-w-4xl space-y-20">
      <header>
        <h1 className="text-5xl font-bold mb-6 text-white">Our <span className="text-green-500">Solutions Portfolio</span></h1>
        <p className="text-neutral-400 text-lg">Teknologi mutakhir untuk melindungi aset bisnis Anda.</p>
      </header>

      {/* Solutions Grid */}
      <div className="grid gap-6">
        {solutions.map((sol, index) => (
          <motion.div key={index} className="flex gap-6 items-start p-8 bg-neutral-900 border border-neutral-800 rounded-2xl hover:border-green-600 transition-all">
            <div className="p-4 bg-black rounded-xl border border-neutral-800">{sol.icon}</div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-white">{sol.title}</h3>
              <p className="text-neutral-400 leading-relaxed">{sol.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* TAMBAHAN: Agar tidak sepi - Section Ringkas */}
      <section className="grid grid-cols-3 gap-8 pt-10 border-t border-neutral-800">
        {[
          { icon: <CheckCircle className="text-green-500" />, label: "Certified Expert" },
          { icon: <BarChart className="text-green-500" />, label: "Scalable Growth" },
          { icon: <Users className="text-green-500" />, label: "24/7 Support" }
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-neutral-400">
            {item.icon}
            <span className="font-semibold">{item.label}</span>
          </div>
        ))}
      </section>
    </div>
  );
}