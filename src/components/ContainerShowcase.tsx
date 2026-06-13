/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CONTAINER_MODELS } from '../data/staticData';
import { Sparkles, HardHat, Check, Calendar, Truck, Camera, Trash2 } from 'lucide-react';
import contenedorImg from '../../assets/contenedor.png';

interface ContainerShowcaseProps {
  onSelectAction: (type: 'contenedor' | 'recogida') => void;
}

export default function ContainerShowcase({ onSelectAction }: ContainerShowcaseProps) {
  const selectedModel = CONTAINER_MODELS[0];
  const [containerPhoto, setContainerPhoto] = useState<string | null>(contenedorImg);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('go_reciclajes_custom_container_photo');
      if (saved) {
        setContainerPhoto(saved);
      }
    } catch (e) {
      console.error('Error reading localStorage custom photo:', e);
    }
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Por favor, selecciona una imagen menor de 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        try {
          localStorage.setItem('go_reciclajes_custom_container_photo', base64String);
          setContainerPhoto(base64String);
        } catch (error) {
          console.error("Storage error:", error);
          // If quota exceeded, just keep in transient React state
          setContainerPhoto(base64String);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    try {
      localStorage.removeItem('go_reciclajes_custom_container_photo');
    } catch (e) {
      console.error(e);
    }
    setContainerPhoto(null);
  };

  return (
    <section id="contenedores" className="py-24 px-4 sm:px-6 lg:px-8 bg-neutral-900 text-white relative overflow-hidden">
      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-orange-500/5 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-red-500/5 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-orange-500/20 border border-orange-500/30 text-orange-400 font-bold uppercase tracking-wider text-xs px-4 py-1.5 rounded-full select-none">
            <HardHat className="w-3.5 h-3.5" />
            Modelo Homologado Único
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Nuestro Contenedor Metálico Reforzado
          </h2>
        </div>

        {/* Selected Container Model Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-8">
          
          {/* Left panel: Container photo */}
          <div className="lg:col-span-5 rounded-3xl border border-neutral-800 min-h-[440px] overflow-hidden animate-fade-in animate-once">
            <img
              src={contenedorImg}
              alt="Contenedor metálico reforzado Go Reciclajes"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right panel: Engineering specifications and features card */}
          <div className="lg:col-span-7 bg-neutral-800/40 rounded-3xl p-6 sm:p-8 border border-neutral-700/60 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-black uppercase text-orange-400 tracking-widest block mb-1">
                  INGENIERÍA LOGÍSTICA FLEXIBLE
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {selectedModel.name}
                </h3>
                <p className="text-neutral-300 text-sm sm:text-base mt-2 leading-relaxed">
                  {selectedModel.description}
                </p>
              </div>

              {/* Spec values list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-neutral-800/80 p-4 rounded-xl border border-neutral-700/50">
                  <span className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block">
                    Capacidad de Volumen Estanco
                  </span>
                  <span className="text-base sm:text-lg font-bold text-white block mt-1">
                    {selectedModel.capacity}
                  </span>
                </div>
                <div className="bg-neutral-800/80 p-4 rounded-xl border border-neutral-700/50">
                  <span className="text-neutral-400 text-[10px] uppercase font-bold tracking-wider block">
                    Rango de Colocación y Movilidad
                  </span>
                  <span className="text-base sm:text-lg font-bold text-orange-400 block mt-1">
                    {selectedModel.placementLocation}
                  </span>
                </div>
              </div>

              {/* Security features list */}
              <div>
                <span className="text-xs font-black text-neutral-400 uppercase tracking-wider block mb-3">
                  Puntos Clave de Seguridad y Estructura
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedModel.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-300 font-medium">
                      <div className="p-1 rounded bg-orange-500/10 text-orange-400 shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Selecting interactive dual core trigger to contacts prefill */}
            <div className="mt-8 pt-6 border-t border-neutral-700/80">
              <p className="text-xs text-left text-neutral-400 font-bold mb-4 uppercase tracking-wider">
                Coste de Tramitación y Servicios: <span className="text-green-400 font-black ml-1">TOTALMENTE GRATUITO / SIN COSTE</span>
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => onSelectAction('recogida')}
                  className="inline-flex justify-center items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-755 text-white font-bold text-sm px-5 py-4 rounded-xl shadow-lg hover:shadow-orange-500/20 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <Truck className="w-4 h-4 text-white/90" />
                  Solicitar Recogida Directa de Ropa
                </button>

                <button
                  onClick={() => onSelectAction('contenedor')}
                  className="inline-flex justify-center items-center gap-2 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-bold text-sm px-5 py-4 rounded-xl shadow-lg hover:shadow-white/5 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-orange-400" />
                  Solicitar Contenedor para Eventos o Zonas
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
