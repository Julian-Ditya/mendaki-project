import { motion } from 'framer-motion';
import { MapPin, Calendar, ArrowDown, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Generate particles outside component to avoid Math.random() during render
const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 5,
  duration: 8 + Math.random() * 5,
}));

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background parallax */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />
      </div>

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 bg-amber-300/40 rounded-full"
          initial={{ x: `${p.x}vw`, y: '100vh' }}
          animate={{ y: -100, opacity: [0, 1, 0] }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
          }}
        />
      ))}

      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <Badge className="mb-6 bg-amber-400/10 border-amber-400/30 text-amber-300 backdrop-blur">
            <Star className="w-3 h-3 mr-1 fill-amber-400" /> Open Trip Terpopuler 2026
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] mb-6">
            Sunrise
            <br />
            <span className="text-gradient">Above The Clouds</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-xl">
            Nikmati golden sunrise di ketinggian 2.590 mdpl. Open trip Gunung Prau 2H1M dengan guide profesional, peralatan lengkap, dan dokumentasi cinematic.
          </p>

          <div className="flex flex-wrap gap-4 mb-10 text-sm text-white/70">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" /> Dieng, Wonosobo
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-400" /> Setiap Weekend
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="glow text-base px-8 py-6">
              Booking Sekarang →
            </Button>
            <a href="#itinerary" ><Button size="lg" variant="outline" className="bg-white/5 border-white/20 text-white hover:bg-white/10 text-base px-8 py-6 w-full">
              Lihat Itinerary
            </Button></a>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}