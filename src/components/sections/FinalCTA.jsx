// sections/FinalCTA.jsx
import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FinalCTA() {
  return (
    <section className="py-24 px-6 md:px-8 lg:px-12 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />

      <div className="container mx-auto max-w-3xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <Rocket className="w-14 h-14 text-amber-400 mx-auto mb-6" />
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Siap untuk <span className="text-gradient">petualangan</span>mu?
          </h2>
          <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">
            Slot terbatas setiap minggunya. Amankan tempatmu sekarang sebelum kehabisan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="glow text-base px-10 py-6">
              Booking via WhatsApp
            </Button>
            <Button size="lg" variant="outline" className="bg-white/5 border-white/20 text-white hover:bg-white/10 text-base px-10 py-6">
              Download Brosur
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}