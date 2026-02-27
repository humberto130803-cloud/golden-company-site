import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';

type Product = {
  name: string;
  image: string;
};

type Category = {
  id: string;
  name: string;
  products: Product[];
};

const categories: Category[] = [
  {
    id: 'oficina',
    name: 'Útiles de Oficina',
    products: [
      { name: 'Papel Carta & Legal', image: '/products/page3_img2.jpeg' },
      { name: 'Folders Manila (Carta y Oficio)', image: '/products/page3_img4.jpeg' },
      { name: 'Pendaflex Carta & Legal', image: '/products/page3_img5.jpeg' },
      { name: 'Sobres Manila (varios tamaños)', image: '/products/page4_img2.jpeg' },
      { name: 'Bolígrafos (Retráctil, Grip, BIC)', image: '/products/page4_img7.jpeg' },
      { name: 'Lápices (Mongol, Graduado, Mecánico)', image: '/products/page4_img8.jpeg' },
      { name: 'Marcadores de Tablero & Permanentes', image: '/products/page5_img4.jpeg' },
      { name: 'Resaltadores (punta fina y bicelada)', image: '/products/page5_img6.jpeg' },
      { name: 'Correctores Pentel & Studmark', image: '/products/page5_img7.jpeg' },
      { name: 'Engrapadoras & Grapas', image: '/products/page5_img9.jpeg' },
      { name: 'Post-It, Tape Scotch & Masking', image: '/products/page6_img6.jpeg' },
      { name: 'Clips, Binder Clips & Mariposa', image: '/products/page7_img4.jpeg' },
      { name: 'Calculadoras (10, 12, 14 dígitos)', image: '/products/page8_img4.jpeg' },
      { name: 'Bandejas & Sets de Escritorio', image: '/products/page8_img6.jpeg' },
      { name: 'Folders Plásticos & Portafolios', image: '/products/page9_img5.jpeg' },
      { name: 'Acordeones (Carta & Legal)', image: '/products/page9_img8.jpeg' },
      { name: 'Tableros Blancos & de Corcho', image: '/products/page10_img6.jpeg' },
      { name: 'Tintas (Canon, HP, Epson)', image: '/products/page11_img4.jpeg' },
      { name: 'Baterías Duracell (AA, AAA, C, 9V)', image: '/products/page12_img5.jpeg' },
      { name: 'Mouse Microsoft (con cable e inalámbrico)', image: '/products/page12_img9.jpeg' },
      { name: 'Memorias USB Maxell (8, 16, 32 GB)', image: '/products/page13_img2.jpeg' },
    ],
  },
  {
    id: 'limpieza',
    name: 'Productos de Limpieza',
    products: [
      { name: 'Alcohol Desnaturalizado 70° (Galón)', image: '/products/page15_img2.jpeg' },
      { name: 'Alcohol en Gel 70% (Galón)', image: '/products/page15_img3.jpeg' },
      { name: 'Desinfectante Neutro SAR', image: '/products/page15_img7.jpeg' },
      { name: '409 Limpiador Multi-Propósito', image: '/products/page15_img6.jpeg' },
      { name: 'Cloro al 3% - 5.25%', image: '/products/page16_img5.jpeg' },
      { name: 'Desengrasante Heavy Duty', image: '/products/page15_img10.jpeg' },
      { name: 'Jabón Líquido de Manos', image: '/products/page16_img8.jpeg' },
      { name: 'Jabón Lavaplatos VEL & Axion', image: '/products/page17_img9.jpeg' },
      { name: 'Detergente en Polvo (10 Kg)', image: '/products/page17_img6.jpeg' },
      { name: 'Lysol Disinfectant Spray', image: '/products/page17_img10.jpeg' },
      { name: 'Insecticida Raid & Baigon', image: '/products/page17_img2.jpeg' },
      { name: 'Ambientadores (Glade, Air Wick)', image: '/products/page18_img4.jpeg' },
      { name: 'Escobas, Cepillos & Lampazos', image: '/products/page19_img3.jpeg' },
      { name: 'Mopas de Microfibra & Algodón', image: '/products/page21_img2.jpeg' },
      { name: 'Cubos con Exprimidor (32-36 Lt)', image: '/products/page21_img7.jpeg' },
      { name: 'Paños de Microfibra & Wypall', image: '/products/page22_img6.jpeg' },
      { name: 'Guantes (Latex, Nitrilo, Industriales)', image: '/products/page23_img4.jpeg' },
      { name: 'Dispensadores (Jabón, Toalla, Papel)', image: '/products/page25_img5.jpeg' },
      { name: 'Papel Higiénico Jumbo & Rollito', image: '/products/page25_img10.jpeg' },
      { name: 'Papel Toalla (6 rollos, 150-250 mt)', image: '/products/page26_img4.jpeg' },
      { name: 'Bolsas de Basura (todos los tamaños)', image: '/products/page24_img9.jpeg' },
      { name: 'Cestos para Basura (4-64 Galones)', image: '/products/page24_img2.jpeg' },
    ],
  },
  {
    id: 'cafeteria',
    name: 'Productos de Cafetería',
    products: [
      { name: 'Café Durán Tradicional (425g & 5 lb)', image: '/products/page31_img5.jpeg' },
      { name: 'Café Instantáneo Durán (Granulado)', image: '/products/page31_img7.jpeg' },
      { name: 'Café Coclé & Sello Rojo', image: '/products/page31_img11.jpeg' },
      { name: 'Cappuccino & Mocaccino Durán', image: '/products/page31_img9.jpeg' },
      { name: 'Azúcar Morena La Estrella (5 lb)', image: '/products/page30_img2.jpeg' },
      { name: 'Azúcar & Endulzantes en Sobres', image: '/products/page30_img4.jpeg' },
      { name: 'Splenda & Estevia', image: '/products/page30_img5.jpeg' },
      { name: 'Cremora (Nestlé, en sobres y botes)', image: '/products/page31_img4.jpeg' },
      { name: 'Té Durán (Boldo, Canela, Limón, Manzanilla)', image: '/products/page32_img4.jpeg' },
      { name: 'Leche Nestlé Klim & Nevada', image: '/products/page33_img2.jpeg' },
      { name: 'Agua Purificada (8 oz & 16.9 oz)', image: '/products/page33_img7.jpeg' },
      { name: 'Coca-Cola Regular & Zero', image: '/products/page34_img2.jpeg' },
      { name: 'Canada Dry & Fresca', image: '/products/page34_img5.jpeg' },
      { name: 'Vasos de Cartón con Asa (8 oz)', image: '/products/page34_img8.jpeg' },
      { name: 'Cubiertos Desechables', image: '/products/page34_img7.jpeg' },
      { name: 'Platos Biodegradables', image: '/products/page35_img3.jpeg' },
      { name: 'Servilletas Premium & Scott', image: '/products/page35_img7.jpeg' },
      { name: 'Filtros de Café', image: '/products/page32_img2.jpeg' },
    ],
  },
  {
    id: 'proteccion',
    name: 'Elementos de Protección',
    products: [
      { name: 'Alfombras con Logotipo (interiores y exteriores)', image: '/products/page37_img3.jpeg' },
      { name: 'Lonas para Elevadores de Carga', image: '/products/page37_img4.jpeg' },
      { name: 'Guantes de Trabajo', image: '/products/page38_img2.jpeg' },
      { name: 'Lentes de Seguridad & Monogafas', image: '/products/page38_img3.jpeg' },
      { name: 'Conos de Señalización (28" & 36")', image: '/products/page38_img4.jpeg' },
      { name: 'Delineador Vial Tipo Poste (43")', image: '/products/page38_img5.jpeg' },
      { name: 'Cinta Amarilla Precaución', image: '/products/page38_img6.jpeg' },
      { name: 'Cinta Roja Peligro', image: '/products/page38_img10.jpeg' },
      { name: 'Letreros PVC (Prohibido Fumar)', image: '/products/page38_img8.png' },
      { name: 'Letreros Ruta de Evacuación (Fotoluminiscentes)', image: '/products/page38_img9.png' },
      { name: 'Letreros Salida (Fotoluminiscentes)', image: '/products/page39_img2.jpeg' },
      { name: 'Letreros Peligro Alto Voltaje', image: '/products/page39_img3.jpeg' },
      { name: 'Letreros Contra Incendio', image: '/products/page39_img4.jpeg' },
      { name: 'Bolsillos Acrílicos (Carta & Oficio)', image: '/products/page39_img7.jpeg' },
      { name: 'Muebles Personalizados a Medida', image: '/products/page39_img8.jpeg' },
    ],
  },
  {
    id: 'navidad',
    name: 'Productos Navideños',
    products: [
      { name: 'Árbol Oncor Colorado (6 pies)', image: '/products/page41_img2.jpeg' },
      { name: 'Árbol Oncor Douglas (5 pies)', image: '/products/page41_img3.jpeg' },
      { name: 'Juego de Árbol de Navidad (3 piezas)', image: '/products/page41_img4.jpeg' },
      { name: 'Reno Decorativo', image: '/products/page41_img5.jpeg' },
      { name: 'Luces Cálidas Sienna (100 & 200 unidades)', image: '/products/page41_img6.jpeg' },
      { name: 'Sets de Esferas Navideñas (8 & 24 piezas)', image: '/products/page41_img7.jpeg' },
    ],
  },
];

export default function Products() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [activeCategory, setActiveCategory] = useState('oficina');

  const currentCategory = categories.find((c) => c.id === activeCategory)!;

  return (
    <section id="productos" className="py-32 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #D4A843 1px, transparent 0)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-gold font-medium text-sm tracking-widest uppercase"
          >
            Nuestro Catálogo
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-bold text-brown-dark mt-4 mb-6"
          >
            Más de <span className="text-gold">500 productos</span> para tu empresa
          </motion.h2>
        </div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gold text-white shadow-[0_4px_20px_rgba(212,168,67,0.3)]'
                  : 'bg-white/60 text-brown/60 hover:bg-white hover:text-brown-dark border border-gold/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Product grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {currentCategory.products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="group bg-white/70 border border-gold/5 rounded-2xl overflow-hidden hover:bg-white hover:border-gold/20 hover:shadow-[0_8px_30px_rgba(212,168,67,0.1)] transition-all duration-300"
            >
              <div className="aspect-square bg-white/50 p-4 flex items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="px-4 py-3 border-t border-gold/5">
                <span className="text-sm text-brown/70 group-hover:text-brown-dark transition-colors duration-300 line-clamp-2 leading-snug">
                  {product.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-brown/40 mb-4">
            ¿No encuentras lo que buscas? Contáctanos para una cotización personalizada.
          </p>
          <a
            href="https://wa.me/50761479168"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-white font-semibold rounded-full hover:bg-gold-dark transition-all duration-300 hover:shadow-[0_4px_20px_rgba(212,168,67,0.4)]"
          >
            Solicitar Catálogo Completo
            <ChevronRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
