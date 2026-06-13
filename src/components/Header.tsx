/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, Clock, Mail, MapPin, Menu, X, Truck } from 'lucide-react';
import logoImg from '../../assets/logo.png';

interface HeaderProps {
  onOpenRequests: () => void;
}

export default function Header({ onOpenRequests }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'El Viaje de la Ropa', href: '#viaje-ropa' },
    { label: 'Contenedores', href: '#contenedores' },
    { label: 'Calculadora Eco', href: '#calculadora' },
    { label: 'Casos de Éxito', href: '#casos-exito' },
    { label: 'Solicitar Instalación', href: '#contacto' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar with quick info */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 text-white text-xs py-2 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center items-center gap-4">
            <span className="flex items-center gap-1 font-medium select-none">
              <MapPin className="w-3.5 h-3.5" />
              Sede: Yuncler, Toledo (Toda España)
            </span>
            <span className="flex items-center gap-1 font-medium select-none">
              <Clock className="w-3.5 h-3.5" />
              Horario: 9:00 - 15:00 (L-V)
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="mailto:goreciclajes@gmail.com" 
              className="flex items-center gap-1 hover:underline transition-all duration-150"
            >
              <Mail className="w-3.5 h-3.5" />
              goreciclajes@gmail.com
            </a>
            <a 
              href="tel:+34610612437" 
              className="flex items-center gap-1 bg-white/15 px-2.5 py-0.5 rounded-full hover:bg-white/25 transition-all text-xs font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              610 612 437
            </a>
          </div>
        </div>
      </div>

      {/* Main glass navigation menu */}
      <nav className="glass-panel border-b border-orange-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo area */}
            <a href="#inicio" className="flex items-center gap-3 group">
              <img
                src={logoImg}
                alt="Go Reciclajes logo"
                className="w-12 h-12 rounded-xl object-contain group-hover:scale-105 transition-all duration-300 shadow-md shadow-orange-500/20"
                style={{ backgroundColor: '#E16B13' }}
              />
              <div className="w-px h-10 bg-orange-200" />
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight leading-none bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 bg-clip-text text-transparent">
                  GO RECICLAJES
                </span>
                <span className="text-[10px] font-black tracking-widest text-neutral-500 uppercase leading-none mt-1">
                  S.L. &bull; Textiles España
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-6">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-medium text-sm text-neutral-600 hover:text-orange-500 transition-all duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={onOpenRequests}
                className="text-xs bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold px-3 py-1.5 rounded-lg transition-colors border"
                title="Ver solicitudes de contenedor tramitadas en esta sesión"
              >
                Panel de Ruta
              </button>
            </div>

            {/* Call To Action Button */}
            <div className="hidden lg:flex items-center">
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 text-white text-sm font-bold px-5 py-3 rounded-xl shadow-lg shadow-orange-500/10 hover:shadow-orange-500/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <Truck className="w-4 h-4 text-orange-200" />
                Solicitar Recogida
              </a>
            </div>

            {/* Mobile menu toggle */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={onOpenRequests}
                className="text-[11px] bg-stone-100 text-stone-700 font-bold px-2.5 py-1.5 rounded-lg mr-1 border"
              >
                Mis Solicitudes
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 rounded-xl bg-orange-50 text-orange-600 hover:bg-orange-100 focus:outline-none transition-all"
                aria-label="Abrir menú"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        {isMobileMenuOpen && (
          <div className="lg:hidden glass-panel border-t border-orange-100 animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-base font-semibold text-neutral-700 hover:bg-orange-50 hover:text-orange-500 transition-all"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 border-t border-orange-100 flex flex-col gap-3 px-4">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenRequests();
                  }}
                  className="w-full text-center py-2.5 rounded-xl border border-stone-200 text-stone-700 font-bold text-sm bg-stone-50"
                >
                  Ver Solicitudes Activadas
                </button>
                <a
                  href="tel:+34610612437"
                  className="inline-flex justify-center items-center gap-2 bg-stone-100 hover:bg-stone-200 text-neutral-800 text-sm font-bold py-3 rounded-xl transition-all"
                >
                  <Phone className="w-4 h-4" />
                  Llamar: 610 612 437
                </a>
                <a
                  href="#contacto"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex justify-center items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 text-white text-sm font-bold py-3 rounded-xl shadow-md transition-all"
                >
                  <Truck className="w-4 h-4 text-orange-200" />
                  Solicitar Recogida
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
