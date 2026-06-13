/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, Clock, MapPin, Recycle, Shirt, ArrowUpCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-850">
      {/* Upper informative row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Core details Column */}
        <div className="md:col-span-4 space-y-6">
          <a href="#inicio" className="flex items-center gap-2">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-orange-500 text-white">
              <Recycle className="w-6 h-6 animate-spin-slow" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Shirt className="w-2.5 h-2.5 text-white fill-white/80" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                GO RECICLAJES
              </span>
              <span className="text-[9px] font-black tracking-widest text-neutral-400 uppercase">
                S.L. &bull; Sostenibilidad Integral
              </span>
            </div>
          </a>
          
          <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
            Especialistas homologados en la retirada, clasificación, acondicionamiento y reciclaje de textiles, ropa usada y calzado depositado en la vía pública de España.
          </p>
          
          <div className="flex gap-4">
            <span className="text-[10px] bg-white/5 border border-white/10 px-3 py-1 rounded-full text-neutral-400 font-bold uppercase tracking-widest">
              NIF: B-********
            </span>
            <span className="text-[10px] bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full text-green-400 font-bold uppercase tracking-widest">
              L.E.R. Autorizado
            </span>
          </div>
        </div>

        {/* Cobertura Direct Links */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-sm font-black text-white uppercase tracking-wider pl-2 border-l-2 border-orange-500">
            Nuestros Servicios
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm text-neutral-400">
            <li>
              <a href="#viaje-ropa" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                &bull; El viaje de la ropa reciclada
              </a>
            </li>
            <li>
              <a href="#contenedores" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                &bull; Modelos de Contenedores Metálicos
              </a>
            </li>
            <li>
              <a href="#calculadora" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                &bull; Calculadora de Ahorro Ambiental
              </a>
            </li>
            <li>
              <a href="#casos-exito" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                &bull; Plan de Implantación y Casos de Éxito
              </a>
            </li>
            <li>
              <a href="#contacto" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                &bull; Contratos gratuitos para Ayuntamientos
              </a>
            </li>
          </ul>
        </div>

        {/* Support office metadata (Toledo location) */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-sm font-black text-white uppercase tracking-wider pl-2 border-l-2 border-orange-500">
            Base Logística España
          </h4>
          
          <div className="space-y-3.5 text-xs sm:text-sm text-neutral-400">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span>Polígono Industrial de Yuncler,<br />Yuncler, Toledo (Castilla-La Mancha)</span>
            </div>

            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-orange-500 shrink-0" />
              <span>Descargas y Rutas: 9:00 - 15:00 (Lunes a Viernes)</span>
            </div>

            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-orange-500 shrink-0" />
              <a href="tel:+34610612437" className="hover:text-white transition-colors">Teléfono Directo: 610 612 437</a>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-orange-500 shrink-0" />
              <a href="mailto:goreciclajes@gmail.com" className="hover:text-white transition-colors">E-Mail: goreciclajes@gmail.com</a>
            </div>
          </div>
        </div>

      </div>

      {/* Middle row: Brand slogan banners */}
      <div className="bg-neutral-900 border-y border-neutral-850 px-4 py-4 text-center text-xs text-neutral-400 font-medium">
        GoReciclajes.es &bull; Especializados en el suministro gratuito de contenedores para la recogida selectiva de ropa usada.
      </div>

      {/* Lower Copyright and Back to Top block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
        <div>
          &copy; {currentYear} Go Reciclajes S.L. Todos los derechos reservados. Diseñado bajo inspiraciones de economía circular.
        </div>
        
        <div className="flex items-center gap-4">
          <span>Yuncler Toledo &bull; España</span>
          <a href="#inicio" className="text-neutral-400 hover:text-orange-400 transition-colors flex items-center gap-1 font-bold">
            Volver Arriba
            <ArrowUpCircle className="w-4 h-4 text-orange-500" />
          </a>
        </div>
      </div>
    </footer>
  );
}
