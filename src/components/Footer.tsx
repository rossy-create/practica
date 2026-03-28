import React from 'react';
import { Facebook, Instagram, Twitter, MessageCircle, Smartphone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-bg border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#inicio" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-tech-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                TELECOMUNICACIONES <span className="text-tech-blue">CHARA</span>
              </span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Expertos en devolverle la vida a tu celular con rapidez, honestidad y garantía. Ubicados en el corazón de Cusco.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-tech-blue hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-tech-blue hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-tech-blue hover:text-white transition-all">
                <Smartphone size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Secciones</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#inicio" className="hover:text-tech-blue transition-colors">Inicio</a></li>
              <li><a href="#servicios" className="hover:text-tech-blue transition-colors">Servicios</a></li>
              <li><a href="#productos" className="hover:text-tech-blue transition-colors">Productos</a></li>
              <li><a href="#nosotros" className="hover:text-tech-blue transition-colors">Nosotros</a></li>
              <li><a href="#contacto" className="hover:text-tech-blue transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Servicios</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>Cambio de Pantalla</li>
              <li>Reparación de Batería</li>
              <li>Reparación de Placa</li>
              <li>Software / Flasheo</li>
              <li>Recuperación de Datos</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Métodos de Pago</h4>
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="bg-[#742284] text-white px-3 py-1 rounded-lg text-xs font-bold">Yape</div>
              <div className="bg-[#00D1FF] text-white px-3 py-1 rounded-lg text-xs font-bold">Plin</div>
              <div className="bg-white/10 text-white px-3 py-1 rounded-lg text-xs font-bold">Efectivo</div>
            </div>
            <p className="text-xs text-gray-600">Pagos rápidos, seguros y sin complicaciones.</p>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs">
            © 2025 Telecomunicaciones Chara — Cusco, Perú. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-xs text-gray-600">
            <a href="#" className="hover:text-gray-400">Términos y Condiciones</a>
            <a href="#" className="hover:text-gray-400">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
