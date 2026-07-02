import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent } from '@/components/ui/dialog';

const images = [
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', title: 'Golden Sunrise' },
  { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', title: 'Sea of Clouds' },
  { src: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800', title: 'Mountain Peak' },
  { src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800', title: 'Starry Night' },
  { src: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800', title: 'Camping View' },
  { src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800', title: 'Trail Journey' },
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="py-24 px-6 md:px-8 lg:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-amber-400 font-semibold mb-3 tracking-widest text-sm">GALERI</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Momen yang <span className="text-gradient">menanti kamu</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelected(img)}
              className="relative aspect-square md:aspect-[4/5] rounded-xl overflow-hidden cursor-pointer group"
            >
              <img src={img.src} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                {img.title}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
            <DialogContent className="max-w-4xl bg-black/95 border-white/10 p-0 overflow-hidden">
              <img src={selected.src} alt={selected.title} className="w-full h-auto" />
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </section>
  );
}