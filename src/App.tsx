/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import StorytellingSection from './components/StorytellingSection';
import ImpactCalculator from './components/ImpactCalculator';
import ContainerShowcase from './components/ContainerShowcase';
import CaseStudiesSection from './components/CaseStudiesSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { InstallationRequest } from './types';
import { X, CheckCircle, PackageOpen, Truck, Trash2, ShieldCheck, Mail, Phone, Calendar, Sparkles } from 'lucide-react';

export default function App() {
  const [prefilledRequestType, setPrefilledRequestType] = useState<'contenedor' | 'recogida' | null>(null);
  const [isRequestsDrawerOpen, setIsRequestsDrawerOpen] = useState<boolean>(false);
  const [activeRequests, setActiveRequests] = useState<InstallationRequest[]>([]);

  // Load created requests from localstorage on mount
  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = () => {
    try {
      const stored = localStorage.getItem('go_reciclajes_requests');
      if (stored) {
        setActiveRequests(JSON.parse(stored));
      } else {
        // Hydrate with some default mock initial values to make the panel feel alive and authentic!
        const initialRequests: InstallationRequest[] = [
          {
            id: 'req-preset-1',
            name: 'Carlos Ruiz (Dpto Sostenibilidad)',
            company: 'Ayuntamiento de Yuncler',
            email: 'urbanismo@yuncler.es',
            phone: '610 612 437',
            city: 'Yuncler, Toledo (Sede central)',
            requestType: 'contenedor',
            placementType: 'municipal',
            message: 'Colocación inicial y ampliación de ruta frente al ayuntamiento principal.',
            date: '24 de Mayo de 2026',
            status: 'En Ruta'
          },
          {
            id: 'req-preset-2',
            name: 'Elena Martínez (Administradora)',
            company: 'Residencial Las Praderas',
            email: 'admin@laspraderas_madrid.es',
            phone: '622 849 193',
            city: 'Valdemoro, Madrid',
            requestType: 'recogida',
            placementType: 'privado',
            message: 'Instalación dentro del recinto para evitar depósitos ajenos.',
            date: '02 de Junio de 2026',
            status: 'Aprobado'
          }
        ];
        localStorage.setItem('go_reciclajes_requests', JSON.stringify(initialRequests));
        setActiveRequests(initialRequests);
      }
    } catch (e) {
      console.error('Error reading localStorage for requests', e);
    }
  };

  const handleSelectServiceAction = (type: 'contenedor' | 'recogida') => {
    setPrefilledRequestType(type);
    
    // Smooth scroll down to contact
    const element = document.getElementById('contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const clearPrefill = () => {
    setPrefilledRequestType(null);
  };

  const handleOpenRequestsDrawer = () => {
    loadRequests();
    setIsRequestsDrawerOpen(true);
  };

  const handleDeleteRequest = (id: string) => {
    try {
      const filtered = activeRequests.filter((r) => r.id !== id);
      localStorage.setItem('go_reciclajes_requests', JSON.stringify(filtered));
      setActiveRequests(filtered);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 relative selection:bg-orange-500 selection:text-white">
      
      {/* Upper info and Navigation glass bar */}
      <Header onOpenRequests={handleOpenRequestsDrawer} />

      {/* Main Sections */}
      <main className="flex-grow">
        
        {/* Full-Screen Immersive Hero */}
        <Hero />

        {/* Circular Economy Storytelling Journey */}
        <StorytellingSection />

        {/* Multi-Profile Environmental Calculator */}
        <ImpactCalculator />

        {/* Interactive Metallized Containers Showcase */}
        <ContainerShowcase onSelectAction={handleSelectServiceAction} />

        {/* Real Case Studies and Interactive Spanish Deployment Hub */}
        <CaseStudiesSection />

        {/* Installation booking proposal form & contact panels */}
        <ContactForm 
          prefilledRequestType={prefilledRequestType} 
          clearPrefill={clearPrefill}
          showRequestsTrigger={activeRequests.length > 0}
          onOpenRequests={handleOpenRequestsDrawer}
        />

      </main>

      {/* Footer Informative Blocks */}
      <Footer />

      {/* Slide-In Requests Tracking Drawer (High-Contrast, Elegant Glass) */}
      {isRequestsDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          <div className="absolute inset-0 overflow-hidden">
            {/* Backdrop element */}
            <div 
              className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm transition-opacity" 
              onClick={() => setIsRequestsDrawerOpen(false)}
            ></div>

            {/* Panel sliding wrapper */}
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <div className="pointer-events-auto w-screen max-w-md transform transition-all duration-300 animate-in slide-in-from-right duration-250 ease-out">
                <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-2xl py-6 relative border-l border-neutral-100">
                  
                  {/* Drawer Header */}
                  <div className="px-6 border-b border-neutral-150 pb-5">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-orange-100 text-orange-600 rounded-xl">
                          <Truck className="w-5 h-5 animate-pulse" />
                        </div>
                        <div>
                          <h2 className="text-lg font-black text-neutral-900 tracking-tight" id="slide-over-title">
                            Mis Solicitudes
                          </h2>
                          <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider">
                            Plan logístico &bull; Go Reciclajes S.L
                          </p>
                        </div>
                      </div>
                      <div className="ml-3 flex h-7 items-center">
                        <button
                          type="button"
                          className="rounded-xl p-2 text-neutral-400 hover:text-neutral-500 hover:bg-neutral-100 outline-none transition-all cursor-pointer"
                          onClick={() => setIsRequestsDrawerOpen(false)}
                        >
                          <span className="sr-only">Cerrar Panel</span>
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Drawer Content Body */}
                  <div className="relative mt-6 flex-1 px-6">
                    {activeRequests.length === 0 ? (
                      <div className="h-4/5 flex flex-col items-center justify-center text-center space-y-4 px-4 py-16">
                        <div className="p-4 bg-orange-50 text-orange-505 rounded-full">
                          <PackageOpen className="w-12 h-12 stroke-1 text-orange-500" />
                        </div>
                        <h4 className="font-bold text-neutral-800 text-base">Sin solicitudes tramitadas</h4>
                        <p className="text-xs text-neutral-500 max-w-xs leading-relaxed">
                          Todavía no has registrado ninguna solicitud de contenedor metálico para esta sesión de navegación. Rellena el formulario del final para verlo reflejado.
                        </p>
                        <a
                          href="#contacto"
                          onClick={() => setIsRequestsDrawerOpen(false)}
                          className="text-white text-xs font-bold bg-orange-550 hover:bg-orange-600 bg-orange-500 px-4 py-2.5 rounded-xl transition-all shadow-md shadow-orange-500/10 inline-block"
                        >
                          Rellenar Formulario Ahora
                        </a>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <p className="text-xs text-neutral-500 font-medium">
                          Aquí se detallan las solicitudes guardadas localmente en este navegador. Las solicitudes están programadas para contacto técnico:
                        </p>

                        <div className="space-y-4">
                          {activeRequests.map((req) => (
                            <div 
                              key={req.id} 
                              className="border border-neutral-150 p-4.5 rounded-2xl bg-neutral-50 hover:bg-neutral-100/50 transition-colors relative group shadow-sm flex flex-col justify-between"
                            >
                              {/* Request heading and status */}
                              <div className="flex justify-between items-start mb-3 gap-2">
                                <div className="space-y-0.5">
                                  <span className="text-[10px] font-black uppercase text-orange-500 tracking-wider block">
                                    {req.requestType === 'contenedor' ? 'Solicitud Contenedor' : 'Solicitud Recogida'}
                                  </span>
                                  <h4 className="font-bold text-neutral-800 text-sm max-w-[200px] truncate leading-tight">
                                    {req.city}
                                  </h4>
                                </div>

                                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-lg border tracking-wide block ${
                                  req.status === 'En Ruta'
                                    ? 'bg-blue-50 text-blue-650 border-blue-200'
                                    : req.status === 'Aprobado'
                                    ? 'bg-green-50 text-green-650 border-green-200'
                                    : 'bg-orange-50 text-orange-650 border-orange-200'
                                }`}>
                                  {req.status}
                                </span>
                              </div>

                              {/* Form submit core metadata */}
                              <div className="text-[11px] text-neutral-600 space-y-1.5 border-t border-neutral-200/60 pt-3">
                                <p className="font-medium">
                                  <span className="text-neutral-400 font-bold">Solicitante:</span> {req.name} ({req.company})
                                </p>
                                <p className="font-medium">
                                  <span className="text-neutral-400 font-bold">Teléfono:</span> {req.phone}
                                </p>
                                <p className="font-medium">
                                  <span className="text-neutral-400 font-bold font-mono">Registro:</span> {req.date}
                                </p>
                                {req.message && (
                                  <p className="text-xs text-neutral-550 italic font-medium bg-neutral-200/40 p-2 rounded-lg mt-1 border border-neutral-200/20">
                                    "{req.message}"
                                  </p>
                                )}
                              </div>

                              {/* Action controls footer */}
                              <div className="flex justify-between items-center mt-4 pt-3.5 border-t border-neutral-200/50">
                                <div className="flex items-center gap-1.5 text-[10px] text-neutral-400 font-bold">
                                  <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
                                  <span>Trazabilidad Activa</span>
                                </div>
                                
                                <button
                                  onClick={() => handleDeleteRequest(req.id)}
                                  className="text-neutral-400 hover:text-red-650 p-1.5 hover:bg-red-50 rounded-lg transition-all border border-transparent hover:border-red-200 group-hover:opacity-100 cursor-pointer"
                                  title="Cancelar o cancelar esta solicitud de simulación"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Drawer Footer Banner */}
                  <div className="px-6 pt-5 border-t border-neutral-150 text-center text-xs text-neutral-400 font-medium">
                    <p>Soporte telefónico rápido:</p>
                    <p className="font-bold text-neutral-800 hover:underline mt-1">
                      <a href="tel:+34610612437">610 612 437</a> &bull; Yuncler Toledo (9:00 - 15:00 h)
                    </p>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
