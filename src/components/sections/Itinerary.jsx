import { motion } from 'framer-motion';
import { Sunrise, Tent, Moon, Coffee } from 'lucide-react';

const days = [
  {
    day: 'Hari 1',
    title: 'Perjalanan & Basecamp',
    icon: Coffee,
    items: [
      '06.00 — Kumpul di titik meeting Yogyakarta/Semarang',
      '10.00 — Tiba di basecamp, registrasi & briefing',
      '12.00 — Makan siang & persiapan start',
      '13.00 — Start pendakian via Patak Banteng',
      '17.00 — Tiba di area camping, setup tenda',
      '19.00 — Makan malam & api unggun',
    ],
  },
  {
    day: 'Hari 2',
    title: 'Sunrise & Pulang',
    icon: Sunrise,
    items: [
      '04.00 — Bangun, siap-siap ke puncak',
      '05.00 — Sunrise di puncak Gunung Prau ✨',
      '07.00 — Foto-foto & sarapan di camp',
      '09.00 — Packing & turun ke basecamp',
      '12.00 — Makan siang & dokumentasi',
      '14.00 — Perjalanan pulang (sampai malam)',
    ],
  },
];

export default function Itinerary() {
  return (
    <section id="itinerary" className="py-24 px-6 md:px-8 lg:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-400 font-semibold mb-3 tracking-widest text-sm">ITINERARY</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            2 Hari <span className="text-gradient">1 Malam</span> petualangan
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {days.map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass rounded-2xl p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-3xl" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-amber-400/10 flex items-center justify-center">
                  <d.icon className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-amber-400 font-semibold">{d.day}</p>
                  <h3 className="text-xl font-bold font-sans">{d.title}</h3>
                </div>
              </div>
              <ul className="space-y-3">
                {d.items.map((item, j) => (
                  <li key={j} className="flex gap-3 text-sm text-white/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}