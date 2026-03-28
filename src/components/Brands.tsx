import React from 'react';
import { BRANDS } from '../constants';

const Brands = () => {
  return (
    <section className="py-16 border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-500 text-sm font-bold uppercase tracking-widest mb-10">
          Reparamos todas las marcas
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all">
          {BRANDS.map((brand) => (
            <span key={brand} className="text-2xl md:text-3xl font-black text-white italic">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
