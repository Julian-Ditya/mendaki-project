import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mountain, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#features', label: 'Keunggulan' },
    { href: '#gallery', label: 'Galeri' },
    { href: '#itinerary', label: 'Itinerary' },
    { href: '#pricing', label: 'Harga' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 md:px-8 lg:px-12 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-bold text-lg">
          <Mountain className="w-6 h-6 text-amber-400" />
          <span>Prau<span className="text-amber-400">Trip</span></span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-amber-400 transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button className="hidden md:inline-flex glow" size="sm">
            Booking Sekarang
          </Button>
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon"><Menu /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black/95 border-l border-white/10">
              <div className="flex flex-col gap-6 mt-10">
                {links.map((l) => (
                  <a key={l.href} href={l.href} className="text-lg">{l.label}</a>
                ))}
                <Button className="glow">Booking Sekarang</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}