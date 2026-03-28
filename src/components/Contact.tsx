import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { PHONE_NUMBER, WHATSAPP_LINK } from '../constants';

const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    modelo: '',
    problema: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hola, mi nombre es ${formData.nombre}. Tengo un ${formData.modelo} con el siguiente problema: ${formData.problema}`;
    window.open(`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="contacto" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              ¿Tienes alguna <span className="text-tech-blue">consulta?</span>
            </h2>
            <p className="text-gray-400 mb-12">
              Estamos listos para ayudarte. Escríbenos o visítanos en nuestro local en Cusco.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-tech-blue/10 rounded-2xl flex items-center justify-center text-tech-blue shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Llámanos o Escríbenos</h4>
                  <p className="text-gray-400 mb-2">917 642 378</p>
                  <div className="flex gap-3">
                    <a href={`tel:+51${PHONE_NUMBER}`} className="text-tech-blue font-bold text-sm hover:underline">Llamar ahora</a>
                    <span className="text-gray-700">|</span>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-tech-blue font-bold text-sm hover:underline">WhatsApp</a>
                  </div>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-electric-blue/10 rounded-2xl flex items-center justify-center text-electric-blue shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Ubicación</h4>
                  <p className="text-gray-400">Cusco, Perú</p>
                  <p className="text-xs text-gray-500 mt-1">Visítanos para un diagnóstico gratuito.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-neon-green/10 rounded-2xl flex items-center justify-center text-neon-green shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Horario de Atención</h4>
                  <p className="text-gray-400">Lunes a Sábado: 9:00 AM - 8:00 PM</p>
                  <p className="text-gray-400">Domingos: Previa cita</p>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-3xl overflow-hidden h-64 border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62065.1764619426!2d-71.99120155!3d-13.5226402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x916e7f09a3c867e9%3A0x4137a22fdad77f08!2sCusco!5e0!3m2!1ses!2spe!4v1711620000000!5m2!1ses!2spe"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 md:p-12 rounded-[2.5rem]"
          >
            <h3 className="text-2xl font-bold mb-8">Envíanos tu consulta</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Nombre Completo</label>
                <input
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-tech-blue focus:outline-none transition-all"
                  placeholder="Ej: Juan Pérez"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Modelo de Celular</label>
                <input
                  type="text"
                  required
                  value={formData.modelo}
                  onChange={(e) => setFormData({...formData, modelo: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-tech-blue focus:outline-none transition-all"
                  placeholder="Ej: Samsung S23 Ultra"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Problema / Consulta</label>
                <textarea
                  required
                  value={formData.problema}
                  onChange={(e) => setFormData({...formData, problema: e.target.value})}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-tech-blue focus:outline-none transition-all resize-none"
                  placeholder="Describe qué le sucede a tu equipo..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-tech-blue hover:bg-tech-blue/80 text-white py-5 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl shadow-tech-blue/20"
              >
                <MessageCircle size={24} />
                Enviar por WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
