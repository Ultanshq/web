'use client';
import { motion } from 'framer-motion';
import { Download, Package } from 'lucide-react';

const products = [
  { name: "CipherGuard Firewall v1.2", version: "1.2.0 (Stable)", desc: "Custom firewall appliance untuk monitoring trafik jaringan secara real-time.", tags: ["Network", "Security", "Hardware"] },
  { name: "Automated VAPT Script Suite", version: "2.4.5 (Beta)", desc: "Kumpulan script Python untuk otomatisasi scanning celah keamanan pada web server.", tags: ["Automation", "Python", "Tooling"] },
  { name: "SecureLog Analytics", version: "0.9.1 (Alpha)", desc: "Platform manajemen log untuk mendeteksi anomali akses pada server secara terpusat.", tags: ["Analytics", "Cloud", "Monitoring"] }
];

export default function ProductPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="w-full space-y-16"
    >
      {/* 1. Header (Pusat) */}
      <header className="text-center flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
          Our <span className="text-green-500">Products</span>
        </h1>
        <p className="text-neutral-400 text-lg max-w-xl">
          Tools premium dan perangkat lunak yang kami kembangkan untuk efisiensi keamanan.
        </p>
      </header>

      {/* 2. Product List */}
      <div className="grid grid-cols-1 gap-6">
        {products.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group flex flex-col md:flex-row justify-between items-center p-8 bg-neutral-900 border border-neutral-800 rounded-2xl hover:border-green-500 transition-all"
          >
            <div className="flex flex-col md:flex-row gap-6 items-center text-center md:text-left">
              <div className="p-4 bg-black rounded-xl border border-neutral-700 w-fit mx-auto md:mx-0">
                <Package className="w-8 h-8 text-green-500" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{p.name}</h3>
                <p className="text-green-400 text-sm mb-2">{p.version}</p>
                <p className="text-gray-400 max-w-md">{p.desc}</p>
                <div className="flex gap-2 mt-4 justify-center md:justify-start">
                  {p.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-widest px-2 py-1 bg-black rounded border border-neutral-700 text-neutral-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <button className="mt-6 md:mt-0 flex gap-2 items-center px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-green-500 transition-all hover:scale-105 shrink-0">
              <Download className="w-4 h-4" /> Download
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}