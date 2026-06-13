/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/staticData';
import { Building, MapPin, Calendar, Award, TrendingUp, CheckCircle } from 'lucide-react';

interface RegionData {
  name: string;
  containers: number;
  kgCollected: number;
  mainCenter: string;
}

const REGION_STATISTICS: Record<string, RegionData> = {
  cantabria: { name: 'Cantabria', containers: 80, kgCollected: 140000, mainCenter: 'Delegación Cantabria (80 contenedores)' },
  valencia: { name: 'Valencia', containers: 80, kgCollected: 150000, mainCenter: 'Delegación Valencia (80 contenedores)' },
  zaragoza: { name: 'Zaragoza', containers: 20, kgCollected: 35000, mainCenter: 'Delegación Zaragoza (20 contenedores de ropa)' },
  resto: { name: 'Resto de España', containers: 220, kgCollected: 385000, mainCenter: 'Cobertura nacional contratada en toda España' },
};

export default function CaseStudiesSection() {
  const [activeCaseId, setActiveCaseId] = useState<string>('case-1');
  const [selectedRegionKey, setSelectedRegionKey] = useState<string>('cantabria');

  const activeCase = CASE_STUDIES.find(c => c.id === activeCaseId) || CASE_STUDIES[0];

  return (
    <section id="casos-exito" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#fafaf9] relative overflow-hidden">
      {/* Biomorphic soft circular ambient light */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-orange-100 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-600 font-bold uppercase tracking-wider text-xs px-4 py-1.5 rounded-full select-none">
            <Award className="w-3.5 h-3.5" />
            Eficacia Comprobada
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight">
            Casos de Éxito y Despliegue Nacional
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg">
            Damos cobertura de recogida y suministro de contenedores en toda España. El año pasado nuestra actividad principal se centró en Valencia y Cantabria, pero operamos y atendemos solicitudes en todo el país.
          </p>
        </div>

        {/* National Stats Highlight Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-xs hover:border-orange-200 transition-colors flex flex-col justify-between">
            <div>
              <span className="text-neutral-500 text-xs font-bold uppercase tracking-wider block mb-1">Recaudación Total Anual</span>
              <span className="text-3xl font-black text-orange-600 block">800.000 - 900.000 kg</span>
            </div>
            <p className="text-xs text-neutral-600 mt-2 font-medium">Textil recuperado exitosamente a nivel nacional durante el último ejercicio operativo.</p>
          </div>
          <div className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-xs hover:border-orange-200 transition-colors flex flex-col justify-between">
            <div>
              <span className="text-neutral-500 text-xs font-bold uppercase tracking-wider block mb-1">Media Mensual Recogida</span>
              <span className="text-3xl font-black text-orange-600 block">70.000 - 90.000 kg</span>
            </div>
            <p className="text-xs text-neutral-600 mt-2 font-medium">Volumen promedio gestionado de forma constante mes a mes por nuestra red logística.</p>
          </div>
          <div className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-xs hover:border-orange-200 transition-colors flex flex-col justify-between">
            <div>
              <span className="text-neutral-500 text-xs font-bold uppercase tracking-wider block mb-1">Disponibilidad de Servicio</span>
              <span className="text-3xl font-black text-orange-600 block">Toda España</span>
            </div>
            <p className="text-xs text-neutral-600 mt-2 font-medium">Suministramos e instalamos contenedores en cualquier municipio, colegio o urbanización del país.</p>
          </div>
        </div>

        {/* Layout split: Cases on Left, Interactive Spain map on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Case study navigator & detailed showcase content */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-neutral-900 border-l-4 border-orange-500 pl-3">
              Historias de Éxito Reales
            </h3>

            {/* Compact Nav Tabs */}
            <div className="flex flex-wrap gap-2">
              {CASE_STUDIES.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveCaseId(item.id)}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all outline-none cursor-pointer ${
                    item.id === activeCaseId
                      ? 'bg-orange-500 text-white shadow-md'
                      : 'bg-white hover:bg-neutral-100 text-neutral-600 border border-neutral-200'
                  }`}
                >
                  {item.clientName}
                </button>
              ))}
            </div>

            {/* Selected Case Study Detail Sheet */}
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
              <div className="flex justify-between items-start border-b border-neutral-100 pb-4">
                <div>
                  <span className="text-[10px] font-black uppercase text-orange-500 tracking-widest block mb-1">
                    {activeCase.tag} &bull; {activeCase.year}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-black text-neutral-900 tracking-tight">
                    {activeCase.clientName}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-xs text-neutral-500 font-bold mt-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-500" />
                    {activeCase.location}
                  </span>
                </div>

                {/* Big Metric Badge */}
                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-3 text-center shrink-0">
                  <span className="text-2xl font-black text-orange-600 block leading-none">
                    {activeCase.percentageMetric}
                  </span>
                  <span className="text-[9px] font-black text-neutral-500 uppercase tracking-wider block mt-1">
                    {activeCase.metricLabel}
                  </span>
                </div>
              </div>

              {/* Challenge / Solution Detail Grid */}
              <div className="space-y-4 text-sm font-medium">
                <div>
                  <span className="text-xs font-black text-red-650 uppercase tracking-wider block mb-1">
                    El Desafío Inicial
                  </span>
                  <p className="text-neutral-600 leading-relaxed font-normal">
                    {activeCase.challenge}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-black text-orange-550 uppercase tracking-wider block mb-1">
                    Nuestra Solución
                  </span>
                  <p className="text-neutral-600 leading-relaxed font-normal">
                    {activeCase.solution}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-black text-green-600 uppercase tracking-wider block mb-1">
                    Impacto Social y Ecológico
                  </span>
                  <div className="bg-green-50/50 border border-green-100 p-4 rounded-xl flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <p className="text-neutral-700 text-xs sm:text-sm font-normal">
                      {activeCase.impactResult}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right: National Deployment Interactive Map & Stats */}
          <div className="lg:col-span-6 bg-gradient-to-br from-neutral-900 to-neutral-950 text-white rounded-3xl p-6 sm:p-8 border border-neutral-850 shadow-xl space-y-6 flex flex-col justify-between min-h-[460px]">
            <div className="space-y-4">
              <span className="text-xs font-black text-orange-400 uppercase tracking-widest block">
                Zonas de Mayor Presencia S.L.
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Mapa Operativo de España
              </h3>
              <p className="text-neutral-400 text-xs sm:text-sm">
                Ofrecemos cobertura y contratación en <strong>toda España</strong>. Aunque el año pasado nuestra actividad principal se concentró con gran fuerza en <strong>Valencia</strong> y <strong>Cantabria</strong>, realizamos retiradas y brindamos servicio en todo el territorio nacional de manera general. Selecciona una delegación para comprobar el número de contenedores y los kilos textiles gestionados desde Yuncler.
              </p>

              {/* Interactive custom buttons to represent regions (high compatibility and fun UI) */}
              <div className="space-y-2 pt-2">
                {/* 3 boxes on top */}
                <div className="grid grid-cols-3 gap-2">
                  {['cantabria', 'valencia', 'zaragoza'].map((key) => {
                    const data = REGION_STATISTICS[key];
                    const isSelected = key === selectedRegionKey;
                    return (
                      <button
                        key={key}
                        onClick={() => setSelectedRegionKey(key)}
                        className={`p-3 rounded-xl font-bold text-xs text-left transition-all outline-none cursor-pointer flex flex-col justify-between h-20 ${
                          isSelected
                            ? 'bg-gradient-to-r from-orange-500 to-red-650 text-white shadow-md border border-orange-400'
                            : 'bg-neutral-850 border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-800'
                        }`}
                      >
                        <div className="flex justify-between items-center w-full">
                          <span className="font-extrabold capitalize truncate">
                            {key}
                          </span>
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                          )}
                        </div>
                        <span className="text-[10px] opacity-80 font-medium mt-1">
                          {data.containers} contenedores
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 1 box below for Resto de España */}
                {(() => {
                  const key = 'resto';
                  const data = REGION_STATISTICS[key];
                  const isSelected = key === selectedRegionKey;
                  return (
                    <button
                      onClick={() => setSelectedRegionKey(key)}
                      className={`w-full p-3 rounded-xl font-bold text-xs text-left transition-all outline-none cursor-pointer flex justify-between items-center ${
                        isSelected
                          ? 'bg-gradient-to-r from-orange-500 to-red-650 text-white shadow-md border border-orange-400'
                          : 'bg-neutral-850 border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-800'
                      }`}
                    >
                      <span className="font-extrabold flex items-center gap-1">
                        🌍 Resto de España (Cobertura Total)
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold opacity-80">
                          más contenedores
                        </span>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                        )}
                      </div>
                    </button>
                  );
                })()}
              </div>
            </div>

            {/* Display regional stats in high contrast glassmorphic sub-box with dynamic liter and kg calculations */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-xs font-black uppercase text-orange-400 tracking-wider">
                  Especificaciones e Impacto
                </span>
                <span className="text-[10px] bg-red-650 text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">
                  Capacidad de Carga
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <span className="text-neutral-400 text-[10px] uppercase font-bold block mb-1">Contenedores</span>
                  <span className="text-xl font-black text-white block">
                    {selectedRegionKey === 'resto' ? '+más' : `${REGION_STATISTICS[selectedRegionKey].containers} uds`}
                  </span>
                  <span className="text-[9px] text-neutral-500 block mt-0.5">Estancos alta seguridad</span>
                </div>
                <div>
                  <span className="text-neutral-400 text-[10px] uppercase font-bold block mb-1">Capacidad Total</span>
                  <span className="text-xl font-black text-orange-400 block">
                    {(REGION_STATISTICS[selectedRegionKey].containers * 250).toLocaleString('es-ES')}L
                  </span>
                  <span className="text-[9px] text-neutral-500 block mt-0.5">250 Litros de volumen / ud</span>
                </div>
                <div>
                  <span className="text-neutral-400 text-[10px] uppercase font-bold block mb-1">Ratio de Carga</span>
                  <span className="text-xl font-black text-white block">
                    0.20 kg / L
                  </span>
                  <span className="text-[9px] text-neutral-500 block mt-0.5">Aprox. densidad textil</span>
                </div>
                <div>
                  <span className="text-neutral-400 text-[10px] uppercase font-bold block mb-1">Peso por Llenado</span>
                  <span className="text-xl font-black text-green-400 block">
                    {(REGION_STATISTICS[selectedRegionKey].containers * 250 * 0.20).toLocaleString('es-ES')} kg
                  </span>
                  <span className="text-[9px] text-neutral-500 block mt-0.5">Ropa por llenado completo</span>
                </div>
              </div>

              <div className="bg-white/5 p-3 rounded-xl flex justify-between items-center text-xs">
                <span className="text-neutral-300 font-medium">Recuperación Total Estimada Anual:</span>
                <strong className="text-orange-400 text-sm font-black">
                  {REGION_STATISTICS[selectedRegionKey].kgCollected.toLocaleString('es-ES')} kg
                </strong>
              </div>

              <div className="text-xs text-neutral-400 pt-2 border-t border-white/5 flex items-center gap-1.5 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0 animate-pulse"></span>
                <span>Base Logística: <strong className="text-white font-semibold">{REGION_STATISTICS[selectedRegionKey].mainCenter}</strong></span>
              </div>
            </div>

            <div className="text-[11px] text-neutral-500 italic text-center font-medium">
              &bull; Suministro coordinado desde Yuncler, Toledo para toda España. Rutas de 9:00 a 15:00 h.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
