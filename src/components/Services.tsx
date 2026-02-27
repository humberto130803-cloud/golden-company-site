import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Briefcase,
  SprayCan,
  Coffee,
  ShieldCheck,
  TreePine,
  Armchair,
} from 'lucide-react';

const services = [
  {
    icon: Briefcase,
    title: 'Útiles de Oficina',
    description: 'Papelería, bolígrafos, marcadores, engrapadoras, calculadoras, tintas, memorias USB y todo lo esencial para tu oficina.',
    items: ['Papelería', 'Escritura', 'Organización', 'Tecnología'],
    accent: 'from-amber-500/20 to-yellow-500/20',
  },
  {
    icon: SprayCan,
    title: 'Productos de Limpieza',
    description: 'Desinfectantes, limpiadores, escobas, lampazos, papel toalla, dispensadores y productos de higiene profesional.',
    items: ['Químicos', 'Herramientas', 'Papel Higiénico', 'Dispensadores'],
    accent: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    icon: Coffee,
    title: 'Cafetería',
    description: 'Café Durán, azúcar, cremas, tés, vasos, cubiertos, servilletas, agua embotellada y bebidas.',
    items: ['Café & Té', 'Endulzantes', 'Desechables', 'Bebidas'],
    accent: 'from-orange-500/20 to-red-500/20',
  },
  {
    icon: ShieldCheck,
    title: 'Elementos de Protección',
    description: 'Guantes, mascarillas, señalización de seguridad, conos viales, letreros fotoluminiscentes y más.',
    items: ['EPP', 'Señalización', 'Seguridad Vial', 'Letreros'],
    accent: 'from-blue-500/20 to-indigo-500/20',
  },
  {
    icon: TreePine,
    title: 'Productos Navideños',
    description: 'Árboles decorativos, luces, esferas navideñas y decoraciones de temporada para tu empresa.',
    items: ['Árboles', 'Luces', 'Decoraciones', 'Esferas'],
    accent: 'from-red-500/20 to-green-500/20',
  },
  {
    icon: Armchair,
    title: 'Muebles Personalizados',
    description: 'Diseñamos y creamos muebles a medida para cualquier espacio, ajustándonos a tus requerimientos.',
    items: ['Diseño', 'Fabricación', 'Instalación', 'A Medida'],
    accent: 'from-purple-500/20 to-pink-500/20',
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="servicios" className="py-32 bg-brown-dark relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-gold/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-gold/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-gold font-medium text-sm tracking-widest uppercase"
          >
            Nuestros Servicios
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-bold text-cream mt-4 mb-6"
          >
            Todo lo que tu empresa{' '}
            <span className="text-shimmer">necesita</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-cream/50 text-lg max-w-2xl mx-auto"
          >
            Proveemos soluciones completas para empresas de todos los tamaños con
            productos de calidad y precios competitivos.
          </motion.p>
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="group relative p-8 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:bg-white/[0.06] hover:border-gold/20 transition-all duration-500 cursor-default"
            >
              {/* Hover gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500`} />

              <div className="relative z-10">
                <div className="w-14 h-14 bg-gold/10 border border-gold/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold/20 group-hover:border-gold/40 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-gold" />
                </div>

                <h3 className="font-display text-xl font-bold text-cream mb-3">
                  {service.title}
                </h3>

                <p className="text-cream/40 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {service.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-xs text-gold/70 bg-gold/5 border border-gold/10 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
