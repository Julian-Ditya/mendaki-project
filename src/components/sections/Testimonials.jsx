import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Andini Pratiwi',
    role: 'Jakarta',
    avatar: 'https://i.pravatar.cc/100?img=47',
    text: 'Pengalaman terbaik! Guide-nya ramah, makanan enak, dan sunrise-nya beneran magical. Worth every penny! 🔥',
    rating: 5,
  },
  {
    name: 'Bagas Wicaksono',
    role: 'Surabaya',
    avatar: 'https://i.pravatar.cc/100?img=12',
    text: 'Awalnya ragu karena pertama kali naik gunung, tapi tim PrauTrip super supportive. Dokumentasinya juga keren banget!',
    rating: 5,
  },
  {
    name: 'Sari Melati',
    role: 'Bandung',
    avatar: 'https://i.pravatar.cc/100?img=45',
    text: 'Sudah 3x ikut trip bareng mereka dan selalu puas. Organisasinya rapi, fasilitas lengkap, harga bersahabat.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 md:px-8 lg:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-400 font-semibold mb-3 tracking-widest text-sm">TESTIMONI</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Kata mereka yang <span className="text-gradient">sudah ikut</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-8 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-amber-400/20" />
              <div className="flex gap-1 mb-4">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-white/80 mb-6 leading-relaxed">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold font-sans">{r.name}</p>
                  <p className="text-xs text-white/50">{r.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}