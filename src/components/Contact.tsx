import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone, Mail, MapPin, Instagram, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contacto" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-gold-lighter/20 to-cream" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-gold font-medium text-sm tracking-widest uppercase"
          >
            Contáctanos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-bold text-brown-dark mt-4 mb-6"
          >
            ¿Listo para <span className="text-gold italic">cotizar</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-brown/50 text-lg max-w-xl mx-auto"
          >
            Escríbenos por WhatsApp o correo electrónico y te responderemos a la brevedad con la mejor propuesta.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 space-y-4"
          >
            {[
              {
                icon: MessageCircle,
                label: 'WhatsApp',
                value: '+507 6147-9168',
                href: 'https://wa.me/50761479168',
                sublabel: 'Respuesta inmediata',
              },
              {
                icon: Phone,
                label: 'Teléfono',
                value: '+507 6209-8337',
                href: 'tel:+50762098337',
                sublabel: 'Línea directa',
              },
              {
                icon: Mail,
                label: 'Correo',
                value: 'salesgoldencompany@gmail.com',
                href: 'mailto:salesgoldencompany@gmail.com',
                sublabel: 'Cotizaciones y consultas',
              },
              {
                icon: Instagram,
                label: 'Instagram',
                value: '@salesgoldencompany',
                href: 'https://instagram.com/salesgoldencompany',
                sublabel: 'Síguenos',
              },
              {
                icon: MapPin,
                label: 'Ubicación',
                value: 'Ciudad de Panamá',
                href: '#',
                sublabel: 'Distribución en todo Panamá',
              },
              {
                icon: Clock,
                label: 'Horario',
                value: 'Lunes a Viernes',
                href: '#',
                sublabel: '8:00 AM - 5:00 PM',
              },
            ].map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                className="group flex items-center gap-4 p-4 bg-white/60 backdrop-blur-sm border border-gold/10 rounded-xl hover:bg-white hover:border-gold/30 hover:shadow-[0_4px_20px_rgba(212,168,67,0.1)] transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                  <item.icon className="w-5 h-5 text-gold" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-brown/40 mb-0.5">{item.label}</div>
                  <div className="text-sm font-semibold text-brown-dark truncate">{item.value}</div>
                  <div className="text-xs text-brown/40">{item.sublabel}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Main CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 bg-brown-dark rounded-3xl p-10 sm:p-14 flex flex-col justify-center relative overflow-hidden"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full blur-[60px]" />

            <div className="relative z-10">
              <div className="font-display italic text-5xl sm:text-6xl text-gold mb-6">
                Golden Company
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-cream mb-4 leading-tight">
                La mejor calidad del mercado la encuentras aquí.
              </h3>
              <p className="text-cream/50 text-lg mb-8 max-w-lg">
                Somos tu distribuidora de confianza en Panamá. Contáctanos hoy y descubre
                por qué empresas líderes confían en nosotros.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/50761479168?text=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20una%20cotizaci%C3%B3n"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold text-brown-dark font-bold rounded-full hover:bg-gold-light transition-all duration-300 hover:shadow-[0_8px_30px_rgba(212,168,67,0.4)]"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
                <a
                  href="mailto:salesgoldencompany@gmail.com"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gold/30 text-cream font-bold rounded-full hover:border-gold hover:bg-gold/10 transition-all duration-300"
                >
                  <Mail className="w-5 h-5" />
                  Enviar Correo
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
