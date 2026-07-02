import { motion } from 'framer-motion';
import { Star, Users, Award, Shield } from 'lucide-react';

const stats = [
  { icon: Users, value: '5.200+', label: 'Traveler Bahagia' },
  { icon: Star, value: '4.9/5', label: 'Rating Google' },
  { icon: Award, value: '350+', label: 'Trip Berhasil' },
  { icon: Shield, value: '100%', label: 'Garansi Refund' },
];

export default function SocialProof() {
  return (
    <section className="relative z-10 -mt-16 px-6 md:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto glass rounded-2xl p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6"
      >
        {stats.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -4 }}
            className="flex flex-col items-center text-center gap-2"
          >
            <s.icon className="w-8 h-8 text-amber-400 mb-1" />
            <div className="text-2xl md:text-3xl font-bold">{s.value}</div>
            <div className="text-xs md:text-sm text-white/60">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}