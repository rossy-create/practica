import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section id="nosotros" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden border border-white/10">
              <img
                src="https://picsum.photos/seed/store-cusco/800/600"
                alt="Nuestro Local"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 glass-card p-8 rounded-3xl z-20 hidden md:block">
              <div className="text-4xl font-black text-tech-blue mb-1">10+</div>
              <div className="text-sm font-bold text-gray-400 uppercase tracking-wider">Años de Experiencia</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Comprometidos con <br />
              <span className="text-tech-blue">tu Conectividad</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              En <strong>TELECOMUNICACIONES CHARA</strong>, entendemos que tu celular es una herramienta vital en tu día a día. Por eso, nos dedicamos a ofrecer soluciones técnicas de alta precisión en la ciudad de Cusco.
            </p>
            
            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <div className="shrink-0 w-6 h-6 rounded-full bg-tech-blue/20 flex items-center justify-center text-tech-blue">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Nuestra Misión</h4>
                  <p className="text-gray-400 text-sm">Devolver la vida a tu celular con rapidez, honestidad y garantía total.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="shrink-0 w-6 h-6 rounded-full bg-tech-blue/20 flex items-center justify-center text-tech-blue">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Calidad Garantizada</h4>
                  <p className="text-gray-400 text-sm">Solo utilizamos repuestos seleccionados para asegurar la durabilidad de cada reparación.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <div className="text-3xl font-bold text-white mb-1">+5k</div>
                <div className="text-xs text-gray-500 uppercase font-bold">Equipos Reparados</div>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <div className="text-3xl font-bold text-white mb-1">100%</div>
                <div className="text-xs text-gray-500 uppercase font-bold">Clientes Satisfechos</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
