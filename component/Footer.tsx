import { Shield, MapPin, Mail, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800 mt-20 p-12 text-neutral-400">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Logo & Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-green-500">
            <Shield size={32} />
            <span className="text-2xl font-bold text-white tracking-tight">CIPHERTECH</span>
          </div>
          <p className="text-sm leading-relaxed">
            Leading provider of enterprise-grade security solutions. Protecting your digital assets with cutting-edge technology.
          </p>
        </div>

        {/* Alamat */}
        <div className="space-y-4">
          <h4 className="text-white font-bold uppercase tracking-wider text-sm">Location</h4>
          <div className="flex items-start gap-3">
            <MapPin className="text-green-500 mt-1" size={18} />
            <p className="text-sm">Ciomas, Bogor<br />Jawa Barat, Indonesia</p>
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h4 className="text-white font-bold uppercase tracking-wider text-sm">Get In Touch</h4>
          <div className="flex items-center gap-3">
            <Mail className="text-green-500" size={18} />
            <p className="text-sm">sultaniskhaqriyadi@gmail.com</p>
          </div>
          <div className="flex items-center gap-3">
            <Globe className="text-green-500" size={18} />
            <p className="text-sm">www.ciphertech.com</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-neutral-800 text-center text-xs">
        <p>© 2026 CipherTech Solutions. All rights reserved.</p>
      </div>
    </footer>
  );
}