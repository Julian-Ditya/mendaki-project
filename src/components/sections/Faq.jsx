import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    q: 'Apakah pemula boleh ikut?',
    a: 'Boleh banget! Gunung Prau termasuk gunung ramah pemula. Track-nya landai dan guide kami akan mendampingi全程.',
  },
  {
    q: 'Perlengkapan apa yang harus dibawa?',
    a: 'Kamu cukup bawa pakaian hangat, jas hujan, senter kepala, dan obat pribadi. Semua alat camping sudah kami sediakan.',
  },
  {
    q: 'Bagaimana jika cuaca buruk?',
    a: 'Kami pantau BMKG H-3. Jika trip dibatalkan karena cuaca ekstrem, kamu bisa reschedule atau refund 100%.',
  },
  {
    q: 'Minimal usia berapa?',
    a: 'Minimal 12 tahun dengan pendamping orang tua. Untuk usia 17-60 tahun bisa ikut mandiri.',
  },
  {
    q: 'Titik kumpul di mana?',
    a: 'Ada 2 titik: Yogyakarta (Stasiun Tugu) dan Semarang (Stasiun Tawang). Detail akan dikirim via WhatsApp H-3.',
  },
  {
    q: 'Cara pembayarannya bagaimana?',
    a: 'DP 50% untuk konfirmasi, pelunasan H-1. Transfer ke rekening resmi perusahaan (bukan pribadi).',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-6 md:px-8 lg:px-12">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <p className="text-amber-400 font-semibold mb-3 tracking-widest text-sm">FAQ</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Pertanyaan yang <span className="text-gradient">sering ditanya</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass rounded-xl px-6 border-white/10 data-[state=open]:border-amber-400/30 transition-colors"
              >
                <AccordionTrigger className="text-left font-semibold font-sans hover:text-amber-400 transition-colors">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-white/70">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}