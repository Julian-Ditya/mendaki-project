import { motion } from 'framer-motion';
import { Battery, Clock, Frown } from 'lucide-react';

const problems = [
  { icon: Battery, text: 'Burnout karena rutinitas kerja yang itu-itu saja?' },
  { icon: Clock, text: 'Liburan cuma 2 hari tapi pengen pengalaman berkesan?' },
  { icon: Frown, text: 'Bingung mau ke mana karena budget terbatas?' },
];

export default function Problem() {
  return (
    <section className="py-24 px-6 md:px-8 lg:px-12">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-amber-400 font-semibold mb-4 tracking-widest text-sm"
        >
          APAKAH KAMU MERASAKAN INI?
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-12"
        >
          Hidup terlalu singkat untuk <span className="text-gradient">tidak berpetualang</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-xl p-6 text-left hover:border-amber-400/30 transition-colors"
            >
              <p.icon className="w-8 h-8 text-amber-400 mb-4" />
              <p className="text-white/80">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}