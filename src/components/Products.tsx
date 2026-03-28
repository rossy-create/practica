import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Filter } from 'lucide-react';
import { PRODUCTS, PHONE_NUMBER } from '../constants';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'audifonos' | 'cargadores' | 'fundas'>('all');

  const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'audifonos', name: 'Audífonos' },
    { id: 'cargadores', name: 'Cargadores' },
    { id: 'fundas', name: 'Fundas' },
  ];

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="productos" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Accesorios para <span className="text-tech-blue">tu Celular</span>
            </h2>
            <p className="text-gray-400">Calidad garantizada para potenciar tu experiencia móvil.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat.id 
                    ? 'bg-tech-blue text-white shadow-lg shadow-tech-blue/20' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card rounded-3xl overflow-hidden group"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-tech-blue text-white px-3 py-1 rounded-lg font-bold text-sm">
                    {product.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-gray-400 text-sm mb-6">{product.description}</p>
                  <a
                    href={`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(`Hola, me interesa el accesorio ${product.name}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-white/5 hover:bg-tech-blue hover:text-white text-white border border-white/10 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    <ShoppingCart size={18} />
                    Pedir por WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Products;
