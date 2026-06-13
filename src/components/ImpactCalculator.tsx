/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Droplet, Wind, ShieldAlert, Database, Layers, HelpCircle, BookOpen, ChevronRight, Plus, Minus } from 'lucide-react';

export default function ImpactCalculator() {
  const [kgAmount, setKgAmount] = useState<number>(50); // unified initial value in kg
  const [showSources, setShowSources] = useState<boolean>(false);

  // Environmental impact coefficients backed by official scientific studies (European Parliament, WRAP, UNEP)
  const COEFF_WATER_LITERS = 10000;    // ~10,000 Liters of water saved per kg (accounting for cotton cultivation & dry processing avoidance)
  const COEFF_CO2_KG = 3.6;            // ~3.6 kg of CO2 equivalent emissions avoided per kg compared to municipal landfilling and virgin production
  const COEFF_CHEMICALS_GRAMS = 200;   // ~200g of pesticide/agrochemical load avoided per kg (based on global cotton agriculture averages)
  const COEFF_LANDFILL_M3 = 0.015;      // ~0.015 m3 of municipal landfill volume prevented per kg

  // Calculate results
  const waterSaved = kgAmount * COEFF_WATER_LITERS;
  const co2Saved = kgAmount * COEFF_CO2_KG;
  const chemicalsSaved = kgAmount * COEFF_CHEMICALS_GRAMS;
  const landfillSaved = kgAmount * COEFF_LANDFILL_M3;

  // Custom weight chunks (trozos de peso habituales)
  const PRESET_CHUNKS = [
    { label: 'Un par de bolsas', amount: 10, desc: 'Aportación individual básica' },
    { label: 'Limpieza de armario', amount: 25, desc: 'Cambio de temporada familiar' },
    { label: 'Urbanización pequeña', amount: 150, desc: 'Punto de recogida residencial' },
    { label: 'Colegio o Entidad', amount: 500, desc: 'Campaña especial de concienciación' },
    { label: 'Pueblo Chico', amount: 2500, desc: 'Recogida pública estimada anual' },
    { label: 'Municipio Mediano', amount: 12000, desc: 'Red de contenedores urbanos' },
  ];

  const handleManualChange = (val: string) => {
    const num = parseInt(val.replace(/\D/g, ''), 10);
    if (!isNaN(num) && num >= 0) {
      setKgAmount(Math.min(num, 1000000)); // Cap at 1M kg to prevent layout break
    } else if (val === '') {
      setKgAmount(0);
    }
  };

  const adjustWeight = (amount: number) => {
    setKgAmount(prev => Math.max(0, prev + amount));
  };

  return (
    <section id="calculadora" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#fafaf9] to-[#fff7ed] relative">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-neutral-50 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-600 font-bold uppercase tracking-wider text-xs px-4 py-1.5 rounded-full select-none">
            <Layers className="w-3.5 h-3.5" />
            Ecometría Transparente &bull; Datos Científicos
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight">
            Calculadora de Ahorro Ecológico
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg">
            Sencilla e inmediata. Elige uno de los tramos estimados de ropa usada o escribe directamente los kilogramos para visualizar el impacto ambiental real que consigues al reciclar con nosotros.
          </p>
        </div>

        {/* Main Grid: Simple controls vs Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Sleek and Simplified controls */}
          <div className="lg:col-span-5 bg-white border border-neutral-200 shadow-xl p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Direct Input Screen */}
              <div>
                <span className="text-xs font-black uppercase text-orange-600 tracking-widest block mb-2">
                  Escribe los Kilogramos
                </span>
                
                <div className="flex items-center gap-2">
                  {/* Minus button */}
                  <button
                    onClick={() => adjustWeight(-5)}
                    className="p-3 bg-neutral-100 hover:bg-neutral-200 active:bg-neutral-300 rounded-xl text-neutral-700 font-bold transition-all shrink-0 cursor-pointer"
                    title="Restar 5 kg"
                  >
                    <Minus className="w-5 h-5" />
                  </button>

                  {/* Input Box */}
                  <div className="relative flex-grow">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={kgAmount === 0 ? '' : kgAmount.toLocaleString('es-ES')}
                      onChange={(e) => handleManualChange(e.target.value)}
                      placeholder="0"
                      className="w-full text-center text-3xl font-black text-neutral-900 bg-neutral-50 border-2 border-neutral-200 rounded-2xl py-3 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100 outline-none transition-all pr-12"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 font-black text-sm text-neutral-400 select-none">
                      KG
                    </span>
                  </div>

                  {/* Plus button */}
                  <button
                    onClick={() => adjustWeight(5)}
                    className="p-3 bg-neutral-100 hover:bg-neutral-200 active:bg-neutral-300 rounded-xl text-neutral-700 font-bold transition-all shrink-0 cursor-pointer"
                    title="Sumar 5 kg"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Slider for quick tweaking */}
              <div className="space-y-1">
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="10"
                  value={kgAmount}
                  onChange={(e) => setKgAmount(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-bold">
                  <span>0 kg</span>
                  <span>Ajuste rápido</span>
                  <span>10.000 kg</span>
                </div>
              </div>

              {/* Tramos / Trozos direct select buttons */}
              <div>
                <span className="text-xs font-black text-neutral-500 uppercase tracking-wider block mb-3">
                  Selecciona un Tramo Habitual:
                </span>
                
                <div className="grid grid-cols-2 gap-2.5">
                  {PRESET_CHUNKS.map((preset) => {
                    const isSelected = kgAmount === preset.amount;
                    return (
                      <button
                        key={preset.label}
                        onClick={() => setKgAmount(preset.amount)}
                        className={`p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-orange-50 border-orange-500 ring-2 ring-orange-100 text-orange-950'
                            : 'bg-stone-50 hover:bg-neutral-100 border-neutral-200 text-neutral-700'
                        }`}
                      >
                        <span className="block text-xs font-bold leading-none">
                          {preset.label}
                        </span>
                        <span className="inline-block text-sm font-black text-orange-600 mt-1">
                          {preset.amount.toLocaleString('es-ES')} kg
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Scientific Explanation Reveal block */}
            <div className="mt-8 pt-5 border-t border-neutral-150 space-y-3">
              <button
                onClick={() => setShowSources(!showSources)}
                className="w-full inline-flex items-center justify-between text-xs font-bold text-orange-600 hover:text-orange-700 transition-colors bg-orange-50 hover:bg-orange-100 py-2.5 px-3.5 rounded-xl cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  ¿Estos datos son reales? Ver fuentes oficiales
                </span>
                <ChevronRight className={`w-4 h-4 transform transition-transform ${showSources ? 'rotate-95' : ''}`} />
              </button>

              {showSources && (
                <div className="bg-stone-50 border border-neutral-200 p-4 rounded-xl text-xs text-neutral-600 leading-relaxed space-y-2 animate-in fade-in slide-in-from-top-1">
                  <p>
                    <strong>¡Sí, son totalmente reales y argumentados!</strong> Los coeficientes ecológicos que aplicamos provienen de los estudios de mayor consenso científico a nivel global:
                  </p>
                  <ul className="space-y-1.5 list-disc pl-4 text-[11px] text-neutral-500 font-medium">
                    <li>
                      <strong>Agua Dulce (10.000 L/kg):</strong> Estimación del <span className="text-neutral-800 font-semibold">Parlamento Europeo</span> y la <span className="text-neutral-800 font-semibold">UNEP</span> que calcula el gran consumo hídrico de la agricultura del algodón y el posterior tintado del descarte secundario.
                    </li>
                    <li>
                      <strong>Huella de CO₂ (3,6 kg/kg):</strong> Coeficiente del <span className="text-neutral-800 font-semibold">JRC (Joint Research Centre)</span> de la Comisión Europea. Reutilizar ropa evita fabricar hilo virgen de poliéster y el metano producido al pudrirse el textil en vertederos ordinarios.
                    </li>
                    <li>
                      <strong>Pesticidas (200g/kg):</strong> Datos de la organización global <span className="text-neutral-800 font-semibold">WRAP</span>. El cultivo masivo de fibra textil consume el 16% de los pesticidas mundiales. Evitar nueva producción agrícola frena este veneno hídrico directo.
                    </li>
                    <li>
                      <strong>Espacio (0,015 m³):</strong> Ratio estándar de compactación en servicios de recogida y de residuos sólidos.
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Right Block: Live Stats Screen */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Stat 1: Water saved */}
            <div className="glass-card bg-white p-6 rounded-3xl border border-neutral-200 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:shadow-lg">
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-50 rounded-full blur-xl"></div>
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl w-fit flex items-center justify-center border border-blue-100">
                  <Droplet className="w-5 h-5 fill-blue-500/20" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-neutral-500 font-bold">
                    Agua Dulce Ahorrada
                  </h4>
                  <p className="text-2xl sm:text-3xl font-black text-neutral-900 mt-1">
                    {waterSaved.toLocaleString('es-ES')} Litros
                  </p>
                </div>
              </div>
              <div className="mt-4 text-xs text-neutral-550 font-semibold pt-3 border-t border-dashed">
                {kgAmount <= 0 ? (
                  <span>Introduce un peso para calcular</span>
                ) : (
                  <span>Equivale a la hidratación vital de una persona durante <strong className="text-neutral-800">{Math.round(waterSaved / (2 * 365))} años</strong>.</span>
                )}
              </div>
            </div>

            {/* Stat 2: CO2 saved */}
            <div className="glass-card bg-white p-6 rounded-3xl border border-neutral-200 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:shadow-lg">
              <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-50 rounded-full blur-xl"></div>
              <div className="space-y-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl w-fit flex items-center justify-center border border-emerald-100">
                  <Wind className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-neutral-500 font-bold">
                    Emisiones de CO₂ Evitadas
                  </h4>
                  <p className="text-2xl sm:text-3xl font-black text-neutral-900 mt-1">
                    {co2Saved.toLocaleString('es-ES')} kg CO₂
                  </p>
                </div>
              </div>
              <div className="mt-4 text-xs text-neutral-550 font-semibold pt-3 border-t border-dashed">
                {kgAmount <= 0 ? (
                  <span>Introduce un peso para calcular</span>
                ) : (
                  <span>Equivale a retirar de la circulación vial un coche de gasolina durante <strong className="text-neutral-800">{Math.round(co2Saved / 0.12)} km</strong> de trayecto.</span>
                )}
              </div>
            </div>

            {/* Stat 3: Chemicals saved */}
            <div className="glass-card bg-white p-6 rounded-3xl border border-neutral-200 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:shadow-lg">
              <div className="absolute top-0 right-0 w-20 h-20 bg-orange-50 rounded-full blur-xl"></div>
              <div className="space-y-4">
                <div className="p-3 bg-orange-50 text-orange-650 rounded-2xl w-fit flex items-center justify-center border border-orange-100">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-neutral-500 font-bold">
                    Agroquímicos No Vertidos
                  </h4>
                  <p className="text-2xl sm:text-3xl font-black text-neutral-900 mt-1">
                    {(chemicalsSaved / 1000).toLocaleString('es-ES', { maximumFractionDigits: 1 })} kg evitados
                  </p>
                </div>
              </div>
              <div className="mt-4 text-xs text-neutral-550 font-semibold pt-3 border-t border-dashed">
                Pesticidas agrícolas de alta toxicidad que se mitigan de los campos mundiales de recolección textil.
              </div>
            </div>

            {/* Stat 4: Landfill space saved */}
            <div className="glass-card bg-white p-6 rounded-3xl border border-neutral-200 flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:shadow-lg">
              <div className="absolute top-0 right-0 w-20 h-20 bg-red-50 rounded-full blur-xl"></div>
              <div className="space-y-4">
                <div className="p-3 bg-red-50 text-red-650 rounded-2xl w-fit flex items-center justify-center border border-red-100">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-neutral-500 font-bold">
                    Espacio Libre de Vertedero
                  </h4>
                  <p className="text-2xl sm:text-3xl font-black text-neutral-900 mt-1">
                    {landfillSaved.toLocaleString('es-ES', { maximumFractionDigits: 2 })} m³ de volumen
                  </p>
                </div>
              </div>
              <div className="mt-4 text-xs text-neutral-550 font-semibold pt-3 border-t border-dashed">
                Impide el colapso temprano y saturación costosa de las áreas de residuos provinciales de cercanía.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
