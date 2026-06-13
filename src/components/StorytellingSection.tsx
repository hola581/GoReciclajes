/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STORY_STEPS } from '../data/staticData';
import { Shirt, Truck, Eye, RefreshCw, Calendar, ArrowRight, HeartHandshake } from 'lucide-react';

export default function StorytellingSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const stepIcons = [
    <Shirt className="w-6 h-6" />,
    <Truck className="w-6 h-6" />,
    <Eye className="w-6 h-6" />,
    <RefreshCw className="w-6 h-6 animate-spin-slow" />,
  ];

  const currentStep = STORY_STEPS[activeStepIndex];

  return (
    <section id="viaje-ropa" className="py-24 px-4 sm:px-6 lg:px-8 bg-neutral-50 relative overflow-hidden">
      {/* Decorative Biomorphic Elements */}
      <div className="absolute top-1/3 left-0 w-64 h-64 bg-orange-200/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-red-200/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-600 font-bold uppercase tracking-wider text-xs px-4 py-1.5 rounded-full">
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            El Ciclo de la Sostenibilidad
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight">
            El Viaje de la Ropa Usada
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg">
            Descubre paso a paso qué ocurre desde que depositas una bolsa con prendas en nuestros contenedores en cualquier punto de España, hasta que completamos su ciclo ecológico en Yuncler, Toledo.
          </p>
        </div>

        {/* Interactive Steps Pipeline - Desktop Horizontal / Mobile List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel: Step selection pipeline (60-30-10 colors) */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <h3 className="text-xl font-bold text-neutral-900 mb-2 pl-2 border-l-4 border-orange-500">
              Fases del Proceso Go Reciclajes
            </h3>
            
            {STORY_STEPS.map((step, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`w-full text-left p-4.5 rounded-2xl flex items-start gap-4 transition-all duration-300 outline-none ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-xl shadow-orange-500/10 scale-[1.01]'
                      : 'bg-white hover:bg-orange-50/50 border border-neutral-200 text-neutral-800'
                  }`}
                >
                  {/* Step status icon */}
                  <div className={`p-3 rounded-xl transition-all flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-white/20 text-white' : 'bg-orange-50 text-orange-500'
                  }`}>
                    {stepIcons[idx]}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        isActive ? 'bg-black/20 text-orange-200' : 'bg-neutral-100 text-neutral-500'
                      }`}>
                        Fase 0{step.stepNumber}
                      </span>
                      <span className={`text-xs font-bold ${isActive ? 'text-white/80' : 'text-neutral-400'}`}>
                        {step.badge}
                      </span>
                    </div>
                    <h4 className="font-bold text-base sm:text-lg tracking-tight">
                      {step.title}
                    </h4>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right panel: Active Step Details with motion fade and layout layers */}
          <div className="lg:col-span-7 h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStepIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-6 sm:p-8 rounded-3xl border border-neutral-200 bg-white flex flex-col justify-between min-h-[440px]"
              >
                {/* Step contents */}
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-black uppercase tracking-widest text-orange-500 block mb-1">
                        Detalle Operativo
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight">
                        {currentStep.title}
                      </h3>
                    </div>
                    <div className="text-4xl sm:text-5xl font-black text-orange-500/20 select-none">
                      0{currentStep.stepNumber}
                    </div>
                  </div>

                  <p className="text-neutral-700 text-base sm:text-lg leading-relaxed font-normal">
                    {currentStep.description}
                  </p>

                  {/* Simulated Visual Art or Flow Blueprint */}
                  <div className="bg-gradient-to-r from-orange-50 to-red-50 p-5 rounded-2xl border border-orange-100/30 flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-orange-600 block uppercase tracking-wider">
                        Compromiso de Sostenibilidad S.L.
                      </span>
                      <p className="text-stone-700 text-sm">
                        Cada kilo recaudado cuenta para reducir toneladas de residuos sólidos en vertederos de toda España.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Environmental Stat box (60-30-10 colors matching) */}
                <div className="mt-8 pt-6 border-t border-neutral-100 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-4 bg-orange-500 text-white rounded-xl p-4 text-center">
                    <span className="text-[10px] uppercase font-bold tracking-widest block opacity-90 mb-1">Dato de Impacto</span>
                    <span className="text-2xl font-black block tracking-tight">CERO</span>
                    <span className="text-xs block font-bold mt-1">Sustancias Tóxicas</span>
                  </div>
                  <div className="md:col-span-8 p-3 bg-neutral-50 rounded-xl border border-neutral-200">
                    <span className="text-xs font-bold text-neutral-800 block mb-1">¿Sabías qué?</span>
                    <p className="text-xs text-neutral-600">
                      {currentStep.environmentalFact}
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Quick controls for step progression */}
            <div className="flex justify-between items-center mt-6 px-4">
              <button
                disabled={activeStepIndex === 0}
                onClick={() => setActiveStepIndex((prev) => prev - 1)}
                className="text-sm font-semibold text-neutral-500 hover:text-orange-500 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                Anterior
              </button>
              <div className="flex gap-1.5">
                {STORY_STEPS.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeStepIndex ? 'w-6 bg-orange-500' : 'w-2 bg-neutral-300'
                    }`}
                  ></div>
                ))}
              </div>
              <button
                disabled={activeStepIndex === STORY_STEPS.length - 1}
                onClick={() => setActiveStepIndex((prev) => prev + 1)}
                className="inline-flex items-center gap-1 text-sm font-semibold text-orange-500 hover:text-orange-600 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                Siguiente
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
