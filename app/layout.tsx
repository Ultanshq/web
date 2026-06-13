import './globals.css';
import { Inter } from 'next/font/google';
// Ubah path import-nya menjadi:
import Navbar from '../component/Navbar';
import Footer from '../component/Footer';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="bg-black">
      <body className={`${inter.className} bg-black text-white`}>
        <Navbar />
        <main className="w-full max-w-7xl mx-auto px-6 py-12 min-h-[80vh]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}