import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';

export default function Testimonial() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-32 bg-cream-dark/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <Quote className="w-12 h-12 text-gold/30 mx-auto mb-8" />

          <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl text-brown-dark font-medium leading-relaxed mb-8 italic">
            "Nos comprometemos a entregar productos de la más alta calidad,
            porque entendemos que el éxito de tu empresa depende de cada detalle."
          </blockquote>

          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-px bg-gold" />
            <span className="font-display italic text-2xl text-gold">Golden Company</span>
            <span className="text-sm text-brown/40">Distribuidora Premium — Panamá</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
