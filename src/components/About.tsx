import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Truck, Award, HeartHandshake } from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Calidad Garantizada',
    description: 'Productos seleccionados de las mejores marcas del mercado.',
  },
  {
    icon: Truck,
    title: 'Entrega Rápida',
    description: 'Servicio de distribución eficiente en toda la Ciudad de Panamá.',
  },
  {
    icon: Award,
    title: 'Precios Competitivos',
    description: 'Las mejores ofertas al por mayor y al detal para tu empresa.',
  },
  {
    icon: HeartHandshake,
    title: 'Atención Personalizada',
    description: 'Asesoría dedicada para encontrar exactamente lo que necesitas.',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="nosotros" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gold-lighter/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold font-medium text-sm tracking-widest uppercase">
                Sobre Nosotros
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-brown-dark mt-4 mb-6 leading-tight">
                Tu aliado estratégico en{' '}
                <span className="text-gold italic">suministros empresariales</span>
              </h2>
              <p className="text-brown/60 text-lg leading-relaxed mb-6">
                Golden Company es una distribuidora panameña especializada en proveer
                soluciones integrales para empresas. Desde útiles de oficina hasta productos
                de limpieza industrial, somos tu fuente confiable para mantener tu negocio
                funcionando al máximo nivel.
              </p>
              <p className="text-brown/60 leading-relaxed mb-8">
                Nos enorgullecemos de ofrecer productos de las mejores marcas a precios
                competitivos, con un servicio de atención al cliente que nos distingue.
                Ya sea que necesites abastecer una oficina completa o equipar tu equipo
                de limpieza, tenemos todo lo que necesitas.
              </p>

              <div className="flex gap-4">
                <a
                  href="#contacto"
                  className="px-6 py-3 bg-gold text-white font-semibold rounded-full hover:bg-gold-dark transition-all duration-300 hover:shadow-[0_4px_20px_rgba(212,168,67,0.4)]"
                >
                  Conócenos
                </a>
                <a
                  href="#servicios"
                  className="px-6 py-3 border border-brown-dark/20 text-brown-dark font-semibold rounded-full hover:border-gold hover:text-gold transition-all duration-300"
                >
                  Nuestros Servicios
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right - Values grid */}
          <div className="grid grid-cols-2 gap-4">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="group p-6 bg-white/60 backdrop-blur-sm border border-gold/10 rounded-2xl hover:border-gold/30 hover:bg-white/80 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(212,168,67,0.1)]"
              >
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors duration-300">
                  <value.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-display font-bold text-brown-dark mb-2">{value.title}</h3>
                <p className="text-sm text-brown/50 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
