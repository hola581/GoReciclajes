/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowDown, Recycle, Map, ShieldCheck, Footprints, ChevronRight, Truck } from 'lucide-react';
import furgoneta from '../../assets/furgoneta.jpg';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-16 px-4 md:px-8 bg-neutral-900 text-white">
      {/* Immersive Biomorphic Background & Gradient Mesh */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-orange-600/30 blur-[120px] animate-pulse"></div>
        <div className="absolute top-1/2 right-10 w-[500px] h-[500px] rounded-full bg-red-650/25 blur-[150px] animate-slow-spin"></div>
        <div className="absolute -bottom-20 left-1/3 w-80 h-80 rounded-full bg-yellow-600/20 blur-[100px]"></div>
        
        {/* Organic wavy lines (rendered in subtle vector lines for biomorphic feel) */}
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100,200 C300,100 200,600 600,400 C1000,200 900,800 1400,600 L1400,1000 L-100,1000 Z" fill="rgba(249, 115, 22, 0.2)" />
          <path d="M-100,400 C400,500 100,800 800,700 C1300,600 1200,900 1800,800 L1800,1000 L-100,1000 Z" fill="rgba(220, 38, 38, 0.15)" />
        </svg>

        {/* Dynamic particles in background */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Text Content & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/25 to-red-500/25 border border-orange-500/40 text-orange-400 text-xs px-4 py-2 rounded-full font-bold uppercase tracking-widest animate-bounce">
            <span className="flex h-2 w-2 rounded-full bg-orange-400 animate-pulse"></span>
            Líderes en Economia Circular Textil
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight select-none">
            Recogida de Ropa Usada en <br />
            <span className="bg-gradient-to-r from-orange-500 via-orange-400 to-red-500 bg-clip-text text-transparent">
              Toda España
            </span>
          </h1>

          <p className="text-neutral-300 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
            Suministramos, instalamos y gestionamos gratuitamente contenedores metálicos de alta seguridad para la recuperación de calzado y ropa usada. Soluciones impecables para <strong className="text-white">ayuntamientos, urbanizaciones, colegios y zonas privadas</strong>. Para la recogida anualmente más de 850.000 kg.
          </p>

          {/* Core Info Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full py-4 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-orange-500" />
              Sistemas Antirrobo
            </div>
            <div className="flex items-center gap-2">
              <Map className="w-5 h-5 text-orange-500" />
              Cobertura Nacional
            </div>
            <div className="flex items-center gap-2">
              <Footprints className="w-5 h-5 text-orange-500" />
              Residuo Cero Certificado
            </div>
          </div>

          {/* Interactive Routing CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
            <a
              href="#contacto"
              className="inline-flex justify-center items-center gap-2.5 bg-gradient-to-r from-orange-500 to-red-650 hover:from-orange-600 hover:to-red-750 text-white font-bold text-base px-8 py-4 rounded-xl shadow-lg shadow-orange-500/10 hover:shadow-orange-500/35 transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
            >
              <Truck className="w-5 h-5 text-orange-200" />
              Solicitar Recogida
              <ChevronRight className="w-4 h-4 text-white/80" />
            </a>
            <a
              href="#contacto"
              className="inline-flex justify-center items-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-base px-8 py-4 rounded-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 hover:border-orange-500/40"
            >
              <Recycle className="w-5 h-5 text-orange-400 animate-spin-slow" />
              Solicitar Contenedor
            </a>
          </div>

          {/* Schedule note */}
          <div className="text-xs text-neutral-400 font-medium">
            &bull; Gestión integral desde <span className="text-orange-400">Yuncler, Toledo</span> con atención logística continuada. Atendemos de <span className="text-white font-bold">9:00 a 15:00</span> al <span className="text-white hover:underline"><a href="tel:+34610612437">610 612 437</a></span>.
          </div>
        </div>

        {/* Right column: Real photo with stat overlay */}
        <div className="lg:col-span-5 relative w-full flex justify-center">
          <div className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-white/10" style={{ minHeight: '700px' }}>
            <img
              src={furgoneta}
              alt="Furgoneta Go Reciclajes cargada de ropa recogida"
              className="w-full h-full object-cover absolute inset-0"
              style={{ minHeight: '700px' }}
            />
            {/* Dark gradient overlay at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            {/* Stat badge */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className="text-neutral-300 text-xs uppercase tracking-widest block font-bold mb-1">
                Ropa Recuperada Anualmente
              </span>
              <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-yellow-400 to-red-500">
                +850.000 kg
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-xs tracking-widest text-neutral-400 font-semibold uppercase">Deslizar para comenzar</span>
        <a href="#viaje-ropa" className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all">
          <ArrowDown className="w-4 h-4 text-orange-400 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
