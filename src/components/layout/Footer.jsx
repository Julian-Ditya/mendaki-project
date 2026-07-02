// layout/Footer.jsx
import { Mountain, Mail, Phone, Link as LinkIcon, Camera } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6 md:px-8 lg:px-12">
      <div className="container mx-auto grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-bold text-lg mb-4">
            <Mountain className="w-6 h-6 text-amber-400" />
            Prau<span className="text-amber-400">Trip</span>
          </div>
          <p className="text-white/60 max-w-sm">
            Open trip gunung terpercaya sejak 2020. Mengantarkan ribuan traveler ke puncak impian mereka.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 font-sans">Kontak</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +62 812-3456-7890</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> hello@prautrip.id</li>
            <li className="flex items-center gap-2"><Camera className="w-4 h-4" /> @prautrip
</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 font-sans">Menu</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><a href="#features">Keunggulan</a></li>
            <li><a href="#gallery">Galeri</a></li>
            <li><a href="#pricing">Harga</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-10 pt-6 border-t border-white/10 text-center text-sm text-white/40">
        © 2026 PrauTrip. All rights reserved.
      </div>
    </footer>
  );
}