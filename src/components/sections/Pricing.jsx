import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const includes = [
  'Transport PP (Yogya/Semarang)',
  'Tiket masuk & registrasi',
  'Guide profesional',
  'Tenda + sleeping bag + matras',
  'Makan 3x + snack + kopi/teh',
  'Dokumentasi foto & video',
  'P3K & asuransi',
  'Free foto drone',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 md:px-8 lg:px-12">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <p className="text-amber-400 font-semibold mb-3 tracking-widest text-sm">HARGA</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Investasi untuk <span className="text-gradient">kenangan seumur hidup</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden border-amber-400/30"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl" />

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-8 pb-8 border-b border-white/10">
            <div>
              <Badge className="mb-3 bg-amber-400/10 border-amber-400/30 text-amber-300">
                <Zap className="w-3 h-3 mr-1" /> Best Seller
              </Badge>
              <h3 className="text-3xl font-bold font-sans mb-2">Open Trip Reguler</h3>
              <p className="text-white/60">2 Hari 1 Malam — All Inclusive</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/50 line-through">Rp 850.000</p>
              <p className="text-5xl font-black text-gradient">Rp 599K</p>
              <p className="text-sm text-white/60">/orang</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3 mb-8">
            {includes.map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-white/80">
                <div className="w-5 h-5 rounded-full bg-amber-400/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-amber-400" />
                </div>
                {item}
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <p className="text-sm text-amber-400">⚡ Sisa 4 slot untuk trip minggu ini!</p>
            <Button size="lg" className="glow text-base px-10 py-6 w-full sm:w-auto">
              Booking Sekarang →
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}