'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const menuItems = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Solutions', path: '/solutions' },
  { name: 'Product', path: '/product' },
  { name: 'Company', path: '/company' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname(); // Deteksi URL saat ini

  return (
    <>
      {/* Tombol Hamburger (Hanya muncul di mobile/saat tertutup) */}
      <button 
        className="fixed top-8 left-8 z-50 text-white" 
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={32} /> : <Menu size={32} />}
      </button>

      {/* Navbar Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav 
            initial={{ x: -300 }} 
            animate={{ x: 0 }} 
            exit={{ x: -300 }}
            className="w-64 h-screen bg-neutral-900 border-r border-neutral-800 p-8 fixed z-40 flex flex-col pt-24"
          >
            <h1 className="text-xl font-bold text-green-500 mb-12 tracking-tighter">CIPHERTECH</h1>
            <ul className="space-y-8">
              {menuItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <motion.li key={item.name} whileHover={{ x: 10 }}>
                    <Link 
                      href={item.path} 
                      className={`transition-colors ${
                        isActive ? 'text-green-500 font-bold' : 'text-gray-400 hover:text-green-500'
                      }`}
                      onClick={() => setIsOpen(false)} // Tutup menu saat diklik
                    >
                      {item.name}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}