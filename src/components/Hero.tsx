import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Smartphone, ShieldCheck } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full tech-gradient pointer-events-none"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-tech-blue/20 blur-[120px] rounded-full"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-electric-blue/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-tech-blue/10 border border-tech-blue/30 text-tech-blue px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <ShieldCheck size={16} />
              Diagnóstico Gratuito
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Tu Celular en <br />
              <span className="text-tech-blue">Manos de Expertos</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-xl">
              Reparaciones rápidas, garantizadas y accesorios de última tecnología para todo tipo de celular en la ciudad de Cusco.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#servicios"
                className="bg-tech-blue hover:bg-tech-blue/80 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 group"
              >
                Ver Servicios
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#productos"
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center"
              >
                Ver Accesorios
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?u=${i}`}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-dark-bg"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-400">
                <span className="text-white font-bold">+1,500</span> clientes satisfechos en Cusco
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 bg-gradient-to-br from-tech-blue/20 to-transparent p-4 rounded-[2.5rem] border border-white/10">
              <img
                src="https://picsum.photos/seed/repair/800/1000"
                alt="Repair Service"
                className="rounded-[2rem] w-full h-auto shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 glass-card p-4 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-neon-green/20 rounded-full flex items-center justify-center text-neon-green">
                <Smartphone size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Reparación</p>
                <p className="text-sm font-bold">Express 24h</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -right-6 glass-card p-4 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-tech-blue/20 rounded-full flex items-center justify-center text-tech-blue">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Garantía</p>
                <p className="text-sm font-bold">100% Asegurada</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
