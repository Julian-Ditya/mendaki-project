import { motion } from 'framer-motion';
import { Camera, Tent, Utensils, UserCheck, Map, HeartPulse } from 'lucide-react';

const features = [
  { icon: UserCheck, title: 'Guide Profesional', desc: 'Bersertifikat & berpengalaman 5+ tahun' },
  { icon: Tent, title: 'Peralatan Lengkap', desc: 'Tent, sleeping bag, matras premium' },
  { icon: Utensils, title: 'Makan 3x Sehari', desc: 'Menu hangat & bergizi di tengah gunung' },
  { icon: Camera, title: 'Free Dokumentasi', desc: 'Foto & video cinematic drone' },
  { icon: Map, title: 'Rute Terbaik', desc: 'Jalur aman dengan view spektakuler' },
  { icon: HeartPulse, title: 'Asuransi Perjalanan', desc: 'Perlengkapan P3K lengkap' },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 md:px-8 lg:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-amber-400 font-semibold mb-3 tracking-widest text-sm"
          >
            KENAPA MEMILIH KAMI
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold"
          >
            Semua yang kamu butuhkan, <span className="text-gradient">sudah termasuk</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="glass rounded-2xl p-8 group hover:border-amber-400/40 transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-amber-400/10 flex items-center justify-center mb-5 group-hover:bg-amber-400/20 transition-colors">
                <f.icon className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold mb-2 font-sans">{f.title}</h3>
              <p className="text-white/60">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}