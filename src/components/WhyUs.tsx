import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, ShieldCheck, Award, CreditCard, Users } from 'lucide-react';

const WhyUs = () => {
  const benefits = [
    {
      icon: CheckCircle2,
      title: 'Diagnóstico Gratuito',
      desc: 'Revisamos tu equipo sin compromiso alguno.',
      color: 'text-neon-green'
    },
    {
      icon: Award,
      title: 'Técnicos Certificados',
      desc: 'Personal con años de experiencia en el rubro.',
      color: 'text-tech-blue'
    },
    {
      icon: Clock,
      title: 'Reparación Express',
      desc: 'La mayoría de fallas se resuelven el mismo día.',
      color: 'text-electric-blue'
    },
    {
      icon: ShieldCheck,
      title: 'Garantía Real',
      desc: 'Todos nuestros trabajos tienen garantía escrita.',
      color: 'text-neon-green'
    },
    {
      icon: CreditCard,
      title: 'Pagos Fáciles',
      desc: 'Aceptamos Yape, Plin y efectivo para tu comodidad.',
      color: 'text-tech-blue'
    },
    {
      icon: Users,
      title: 'Atención Cercana',
      desc: 'Trato directo y honesto con cada cliente.',
      color: 'text-electric-blue'
    }
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            ¿Por qué <span className="text-tech-blue">elegirnos?</span>
          </h2>
          <p className="text-gray-400">Tu confianza es nuestro motor principal.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-5 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all"
            >
              <div className={`shrink-0 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${benefit.color}`}>
                <benefit.icon size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
