import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Solution() {
  return (
    <section className="py-24 px-6 md:px-8 lg:px-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-900/5 to-transparent" />
      <div className="container mx-auto max-w-5xl relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-rose-400/10 rounded-full blur-3xl" />

          <Sparkles className="w-12 h-12 text-amber-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Bayangkan bangun pagi, <br />
            <span className="text-gradient">disambut sunrise emas</span> di atas awan
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Open trip Gunung Prau kami dirancang untuk traveler yang ingin pengalaman mendaki tanpa ribet. Semua sudah kami urus — kamu tinggal datang dan nikmati.
          </p>
          <Button size="lg" className="glow text-base px-8">
            Saya Mau Ikut!
          </Button>
        </motion.div>
      </div>
    </section>
  );
}