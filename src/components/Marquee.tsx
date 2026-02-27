import { motion } from 'framer-motion';

const brands = [
  '3M', 'Scotch', 'Pentel', 'Studmark', 'BIC', 'Duracell', 'Microsoft',
  'Maxell', 'Durán', 'Nestlé', 'Rubbermaid', 'Glade', 'Air Wick', 'Lysol',
  'Raid', 'Pledge', 'Scott', 'Coca-Cola', 'Wypall', 'Oncor',
];

export default function Marquee() {
  return (
    <div className="py-12 bg-cream-dark/50 border-y border-gold/10 overflow-hidden">
      <div className="flex items-center">
        <motion.div
          className="flex gap-12 items-center whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={i}
              className="text-lg font-display text-brown/20 tracking-wider uppercase select-none"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
