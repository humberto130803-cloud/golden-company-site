import { Instagram, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brown-dark border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full border-2 border-gold flex items-center justify-center">
                <span className="font-display text-gold font-bold text-sm">GC</span>
              </div>
              <span className="font-display italic text-2xl text-gold">Golden Company</span>
            </div>
            <p className="text-cream/40 text-sm leading-relaxed mb-6">
              Distribuidora líder en Panamá de productos de limpieza, útiles de oficina,
              cafetería y elementos de protección.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/salesgoldencompany"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-gold/20 hover:border-gold/30 transition-all duration-300"
              >
                <Instagram className="w-4 h-4 text-cream/60" />
              </a>
              <a
                href="mailto:salesgoldencompany@gmail.com"
                className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-gold/20 hover:border-gold/30 transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-cream/60" />
              </a>
              <a
                href="tel:+50761479168"
                className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-gold/20 hover:border-gold/30 transition-all duration-300"
              >
                <Phone className="w-4 h-4 text-cream/60" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-cream mb-4">Navegación</h4>
            <ul className="space-y-2">
              {['Inicio', 'Nosotros', 'Servicios', 'Productos', 'Contacto'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-cream/40 hover:text-gold transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-bold text-cream mb-4">Productos</h4>
            <ul className="space-y-2">
              {[
                'Útiles de Oficina',
                'Productos de Limpieza',
                'Cafetería',
                'Elementos de Protección',
                'Productos Navideños',
                'Muebles Personalizados',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#productos"
                    className="text-sm text-cream/40 hover:text-gold transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-cream mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-cream/60">+507 6147-9168</p>
                  <p className="text-sm text-cream/60">+507 6209-8337</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <p className="text-sm text-cream/60 break-all">salesgoldencompany@gmail.com</p>
              </li>
              <li className="flex items-start gap-2">
                <Instagram className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <p className="text-sm text-cream/60">@salesgoldencompany</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-cream/30">
            &copy; {new Date().getFullYear()} Golden Company. Todos los derechos reservados.
          </p>
          <p className="text-xs text-cream/20">
            Ciudad de Panamá, Panamá
          </p>
        </div>
      </div>
    </footer>
  );
}
