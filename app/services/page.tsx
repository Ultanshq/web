'use client';
import { motion } from 'framer-motion';
import { ShieldCheck, Network, GraduationCap, Lock, Server, Terminal } from 'lucide-react';

const services = [
  { title: "VAPT (Penetration Testing)", desc: "Simulasi serangan terkontrol untuk menemukan celah keamanan sebelum penjahat siber menemukannya.", icon: <ShieldCheck className="w-8 h-8 text-green-500" /> },
  { title: "Network Hardening", desc: "Optimalisasi konfigurasi router, firewall, dan server untuk pertahanan infrastruktur yang tangguh.", icon: <Network className="w-8 h-8 text-green-500" /> },
  { title: "Cyber Security Training", desc: "Pelatihan kesadaran siber bagi tim Anda untuk mencegah serangan phishing dan rekayasa sosial.", icon: <GraduationCap className="w-8 h-8 text-green-500" /> },
  { title: "Data Encryption", desc: "Implementasi standar enkripsi data terbaru untuk menjaga kerahasiaan informasi sensitif perusahaan.", icon: <Lock className="w-8 h-8 text-green-500" /> },
  { title: "Infrastructure Audit", desc: "Analisis menyeluruh terhadap topologi jaringan untuk memastikan kepatuhan standar keamanan.", icon: <Server className="w-8 h-8 text-green-500" /> },
  { title: "Incident Response", desc: "Layanan mitigasi cepat ketika terjadi pelanggaran keamanan pada sistem Anda.", icon: <Terminal className="w-8 h-8 text-green-500" /> }
];

export default function ServicesPage() {
  return (
    // Menghapus max-w-6xl agar mengikuti container utama dari layout.tsx
    // Menambahkan w-full untuk memastikan responsivitas
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
      className="w-full"
    >
<header className="mb-16 text-center flex flex-col items-center">
  {/* Judul dengan warna putih cerah */}
  <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
    Our <span className="text-green-500">Professional Services</span>
  </h1>
  
  {/* Teks pendukung di tengah dan dibatasi lebarnya agar tetap rapi */}
  <p className="text-neutral-400 text-lg max-w-2xl text-center">
    Solusi keamanan siber end-to-end untuk menjaga aset digital Anda.
  </p>
</header>

      {/* Grid responsif: 1 kolom di mobile, 2 di tablet, 3 di desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10, borderColor: "#22c55e" }}
            className="p-8 bg-neutral-900 border border-neutral-800 rounded-2xl transition-all duration-300"
          >
            <div className="mb-6">{service.icon}</div>
            <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
            <p className="text-gray-400 leading-relaxed">{service.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.section 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="mt-20 p-8 md:p-10 bg-gradient-to-r from-neutral-900 to-black border border-green-900/30 rounded-3xl"
      >
        <h2 className="text-2xl font-bold mb-4 text-white">Butuh Konsultasi Khusus?</h2>
        <p className="text-gray-200 mb-6 font-medium max-w-xl">
          Kami menyesuaikan setiap layanan dengan kebutuhan unik infrastruktur Anda.
        </p>
        <a 
          href="mailto:sultaniskhaqriyadi@gmail.com?subject=Konsultasi Layanan Keamanan Siber"
          className="inline-block bg-green-500 hover:bg-green-400 text-black font-bold py-3 px-8 rounded-full transition-all hover:scale-105"
        >
          Hubungi Kami Sekarang
        </a>
      </motion.section>
    </motion.div>
  );
}