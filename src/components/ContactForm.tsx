/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { InstallationRequest } from '../types';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ShieldCheck, HelpCircle, Archive, Trash2 } from 'lucide-react';

interface ContactFormProps {
  prefilledRequestType: 'contenedor' | 'recogida' | null;
  clearPrefill: () => void;
  showRequestsTrigger: boolean;
  onOpenRequests: () => void;
}

export default function ContactForm({
  prefilledRequestType,
  clearPrefill,
  showRequestsTrigger,
  onOpenRequests
}: ContactFormProps) {
  // Form fields
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [requestType, setRequestType] = useState<'contenedor' | 'recogida'>('contenedor');
  const [placementType, setPlacementType] = useState<'municipal' | 'privado' | 'evento'>('municipal');
  const [message, setMessage] = useState('');

  // Validations & success triggers
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [latestRequest, setLatestRequest] = useState<InstallationRequest | null>(null);

  // Sync pre-filled model from showcase selection
  useEffect(() => {
    if (prefilledRequestType) {
      setRequestType(prefilledRequestType);
      
      // Auto scroll to contact form smoothly
      const element = document.getElementById('contacto');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [prefilledRequestType]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Por favor, indícanos el nombre de la persona de contacto.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Escribe una dirección de correo válida (ej: nombre@empresa.com).';
    }
    if (!phone.trim() || !/^[0-9+ ]{9,15}$/.test(phone)) {
      newErrors.phone = 'Introduce un número de teléfono de contacto válido (mínimo 9 dígitos).';
    }
    if (!city.trim()) newErrors.city = 'El municipio o localidad es obligatorio para evaluar las rutas.';
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstField = document.getElementsByName(Object.keys(newErrors)[0])[0];
      if (firstField) firstField.focus();
      return false;
    }
    setErrors({});
    return true;
  };

  const buildMessageText = () => {
    const tipoSolicitud = requestType === 'contenedor' ? 'Solicitud de Contenedor' : 'Solicitud de Recogida Directa';
    const ubicacion = requestType === 'contenedor' ? placementType : 'Recogida directa';
    return `Nueva solicitud desde la web de Go Reciclajes
======================================================
Tipo: ${tipoSolicitud}
Ubicación/Tipo: ${ubicacion}

Nombre: ${name}
Empresa: ${company || 'No indicada'}
Email: ${email}
Teléfono: ${phone}
Municipio: ${city}

Mensaje: ${message || 'Sin comentarios adicionales.'}
======================================================`;
  };

  const clearForm = () => {
    setName(''); setCompany(''); setEmail('');
    setPhone(''); setCity(''); setMessage('');
    clearPrefill();
  };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); };

  const handleSendEmail = () => {
    if (!validate()) return;
    const tipoSolicitud = requestType === 'contenedor' ? 'Solicitud de Contenedor' : 'Solicitud de Recogida Directa';
    const subject = encodeURIComponent(`${tipoSolicitud} - ${city}`);
    const body = encodeURIComponent(buildMessageText());
    window.location.href = `mailto:goreciclajes@gmail.com?subject=${subject}&body=${body}`;
    clearForm();
  };

  const handleSendWhatsApp = () => {
    if (!validate()) return;
    const text = encodeURIComponent(buildMessageText());
    window.open(`https://wa.me/34610612437?text=${text}`, '_blank');
    clearForm();
  };

  return (
    <section id="contacto" className="py-24 px-4 sm:px-6 lg:px-8 bg-neutral-50 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-red-100 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-600 font-bold uppercase tracking-wider text-xs px-4 py-1.5 rounded-full select-none">
            <Archive className="w-3.5 h-3.5" />
            Tramitación Inmediata
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight">
            Solicitudes y Consultas de Servicio
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg">
            ¿Quieres solicitar un contenedor gratuito para tu evento, calle o comunidad, o prefieres tramitar una recogida a domicilio/sede? Rellena el formulario y agendamos el servicio de inmediato.
          </p>
        </div>

        {/* Form and Info columns splitter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel: Company legal details & direct calling information */}
          <div className="lg:col-span-4 bg-gradient-to-b from-orange-500 to-red-650 text-white rounded-3xl p-8 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
            
            <div className="space-y-8">
              <div>
                <span className="text-orange-200 text-xs font-black uppercase tracking-widest block mb-1">
                  Contacto Directo S.L.
                </span>
                <h3 className="text-2xl font-black text-white tracking-tight">
                  Go Reciclajes S.L.
                </h3>
                <p className="text-orange-50 text-sm mt-2 font-medium">
                  Atención directa y colocación de contenedores estancos homologados con cobertura en toda España.
                </p>
              </div>

              {/* Core contacts list */}
              <div className="space-y-6 text-sm font-semibold">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-white/15 rounded-xl text-white">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-orange-200 text-[10px] uppercase font-bold block leading-none">Llámanos</span>
                    <a href="tel:+34610612437" className="text-lg font-bold hover:underline block mt-1">610 612 437</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-white/15 rounded-xl text-white">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-orange-200 text-[10px] uppercase font-bold block leading-none">Email corporativo</span>
                    <a href="mailto:goreciclajes@gmail.com" className="text-base font-bold hover:underline block mt-1">goreciclajes@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-white/15 rounded-xl text-white">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-orange-200 text-[10px] uppercase font-bold block leading-none">Sede e Instalación</span>
                    <span className="text-base font-bold block mt-1 text-white">Yuncler, Toledo (España)</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-white/15 rounded-xl text-white">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-orange-200 text-[10px] uppercase font-bold block leading-none">Horario de Operaciones</span>
                    <span className="text-base block mt-1 font-bold text-white">Lunes a Viernes: 9:00 - 15:00</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-xs text-orange-100 flex items-center gap-2 font-medium">
              <ShieldCheck className="w-4 h-4 text-white shrink-0" />
              <span>Contrato de cesión sin costes ni permanencias obligatorias para el municipio.</span>
            </div>
          </div>

          {/* Right panel: Digital Form */}
          <div className="lg:col-span-8 bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            
            {showSuccessAlert && latestRequest && (
              <div className="mb-6 p-5 bg-green-50 border border-green-200 rounded-2xl flex items-start gap-3.5 animate-in fade-in zoom-in-95 duration-150">
                <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-green-800 font-bold text-base">¡Solicitud Registrada con Éxito!</h4>
                  <p className="text-green-700 text-xs sm:text-sm font-medium">
                    Hemos agendado correctamente tu solicitud de <strong>{latestRequest.requestType === 'contenedor' ? 'Instalación de Contenedor' : 'Recogida Directa de Ropa'}</strong> para <strong>{latestRequest.city}</strong>. Nuestro equipo logístico de <strong>Yuncler (Toledo)</strong> contactará contigo para coordinar los detalles.
                  </p>
                  <button
                    onClick={() => setShowSuccessAlert(false)}
                    className="text-xs font-bold text-green-800 hover:underline mt-2 inline-block cursor-pointer"
                  >
                    Entendido, rellenar otro formulario
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Contact Name */}
                <div className="space-y-2">
                  <label htmlFor="form-name" className="text-xs font-black text-neutral-700 uppercase tracking-wider block">
                    Persona de Contacto *
                  </label>
                  <input
                    id="form-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors(prev => { const d = {...prev}; delete d.name; return d; });
                    }}
                    placeholder="Ej: Manuel García"
                    className={`w-full px-4 py-3 rounded-xl border font-medium text-sm text-neutral-800 placeholder-neutral-400 bg-neutral-50/50 outline-none transition-all focus:bg-white ${
                      errors.name ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-neutral-250 focus:border-orange-500 focus:ring-4 focus:ring-orange-100'
                    }`}
                  />
                  {errors.name && (
                    <span className="text-xs font-bold text-red-650 block mt-1">{errors.name}</span>
                  )}
                </div>

                {/* Institution/Entity */}
                <div className="space-y-2">
                  <label htmlFor="form-company" className="text-xs font-black text-neutral-700 uppercase tracking-wider block">
                    Entidad / Ayuntamiento / Empresa
                  </label>
                  <input
                    id="form-company"
                    name="company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Ej: Ayuntamiento de Yuncler o Comunidad Residencial El Pino"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-250 font-medium text-sm text-neutral-800 placeholder-neutral-400 bg-neutral-50/50 outline-none transition-all focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="form-email" className="text-xs font-black text-neutral-700 uppercase tracking-wider block">
                    Correo Electrónico *
                  </label>
                  <input
                    id="form-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors(prev => { const d = {...prev}; delete d.email; return d; });
                    }}
                    placeholder="nombre@entidad.es"
                    className={`w-full px-4 py-3 rounded-xl border font-medium text-sm text-neutral-800 placeholder-neutral-400 bg-neutral-50/50 outline-none transition-all focus:bg-white ${
                      errors.email ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-neutral-250 focus:border-orange-500 focus:ring-4 focus:ring-orange-100'
                    }`}
                  />
                  {errors.email && (
                    <span className="text-xs font-bold text-red-650 block mt-1">{errors.email}</span>
                  )}
                </div>

                {/* Telephone */}
                <div className="space-y-2">
                  <label htmlFor="form-phone" className="text-xs font-black text-neutral-700 uppercase tracking-wider block">
                    Teléfono de Contacto *
                  </label>
                  <input
                    id="form-phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors(prev => { const d = {...prev}; delete d.phone; return d; });
                    }}
                    placeholder="Ej: 610 612 437"
                    className={`w-full px-4 py-3 rounded-xl border font-medium text-sm text-neutral-800 placeholder-neutral-400 bg-neutral-50/50 outline-none transition-all focus:bg-white ${
                      errors.phone ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-neutral-250 focus:border-orange-500 focus:ring-4 focus:ring-orange-100'
                    }`}
                  />
                  {errors.phone && (
                    <span className="text-xs font-bold text-red-650 block mt-1">{errors.phone}</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Town/City */}
                <div className="space-y-2">
                  <label htmlFor="form-city" className="text-xs font-black text-neutral-700 uppercase tracking-wider block">
                    Municipio y Provincia *
                  </label>
                  <input
                    id="form-city"
                    name="city"
                    type="text"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      if (errors.city) setErrors(prev => { const d = {...prev}; delete d.city; return d; });
                    }}
                    placeholder="Ej: Yuncler, Toledo"
                    className={`w-full px-4 py-3 rounded-xl border font-medium text-sm text-neutral-800 placeholder-neutral-400 bg-neutral-50/50 outline-none transition-all focus:bg-white ${
                      errors.city ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'border-neutral-250 focus:border-orange-500 focus:ring-4 focus:ring-orange-100'
                    }`}
                  />
                  {errors.city && (
                    <span className="text-xs font-bold text-red-650 block mt-1">{errors.city}</span>
                  )}
                </div>

                {/* Placement Zone Sector selector */}
                <div className="space-y-2">
                  <label htmlFor="form-placement" className="text-xs font-black text-neutral-700 uppercase tracking-wider block">
                    {requestType === 'contenedor' ? 'Ubicación para colocar el Contenedor' : 'Zona de Recogida'}
                  </label>
                  <select
                    id="form-placement"
                    value={placementType}
                    disabled={requestType === 'recogida'}
                    onChange={(e) => setPlacementType(e.target.value as any)}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-250 font-medium text-sm text-neutral-850 bg-neutral-50/50 outline-none transition-all focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100 disabled:opacity-50 disabled:bg-neutral-100"
                  >
                    {requestType === 'contenedor' ? (
                      <>
                        <option value="municipal">Vía Pública Municipal / Calle (Colegios o Ayuntamientos)</option>
                        <option value="privado">Zona Privada (Urbanización, empresa, parking)</option>
                        <option value="evento">Evento Temporal (Feria, mercadillos, campaña temporal)</option>
                      </>
                    ) : (
                      <option value="privado">Área Privada / Recogida Local a Domicilio o Sede</option>
                    )}
                  </select>
                </div>
              </div>

              {/* Request Type Selector (Core CTAs represented in form) */}
              <div className="space-y-2">
                <label className="text-xs font-black text-neutral-700 uppercase tracking-wider block">
                  ¿Qué servicio necesitas solicitar? *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setRequestType('contenedor')}
                    className={`p-4 rounded-xl border font-bold text-sm text-left flex flex-col justify-between cursor-pointer transition-all duration-200 ${
                      requestType === 'contenedor'
                        ? 'bg-orange-50 border-orange-500 text-orange-950 ring-2 ring-orange-200'
                        : 'bg-stone-50 hover:bg-neutral-100 border-neutral-200 text-neutral-600'
                    }`}
                  >
                    <div>
                      <span className="block text-[10px] uppercase font-black tracking-wider text-orange-600 mb-1">Opción A</span>
                      <span className="block font-black text-base">Solicitar Contenedor para Eventos o Municipios</span>
                    </div>
                    <span className="block text-xs text-neutral-500 font-medium mt-2 leading-relaxed">
                      Instalación de nuestro contenedor metálico de alta seguridad. Movible a cualquier sitio y evento.
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRequestType('recogida')}
                    className={`p-4 rounded-xl border font-bold text-sm text-left flex flex-col justify-between cursor-pointer transition-all duration-200 ${
                      requestType === 'recogida'
                        ? 'bg-orange-50 border-orange-500 text-orange-950 ring-2 ring-orange-200'
                        : 'bg-stone-50 hover:bg-neutral-100 border-neutral-200 text-neutral-600'
                    }`}
                  >
                    <div>
                      <span className="block text-[10px] uppercase font-black tracking-wider text-orange-600 mb-1">Opción B</span>
                      <span className="block font-black text-base">Solicitar Recogida Comercial/Doméstica Directa</span>
                    </div>
                    <span className="block text-xs text-neutral-500 font-medium mt-2 leading-relaxed">
                      Nuestra flota de camiones pasa directamente a retirar y cargar las bolsas de ropa que nos indiques.
                    </span>
                  </button>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="form-message" className="text-xs font-black text-neutral-700 uppercase tracking-wider block">
                  Comentarios o Requisitos Especiales
                </label>
                <textarea
                  id="form-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Detalla si contáis con un espacio reservado, accesibilidad para camiones o fechas preferenciales..."
                  className="w-full px-4 py-3 rounded-xl border border-neutral-250 font-medium text-sm text-neutral-800 placeholder-neutral-400 bg-neutral-50/50 outline-none transition-all focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                ></textarea>
              </div>

              {/* Submit Trigger - 60-30-10 palette and beautiful performance hover */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
                <div className="text-xs text-neutral-500 text-left">
                  * Campos obligatorios. Evaluamos y respondemos en menos de 24 horas laborables.
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="flex-1 inline-flex justify-center items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-6 py-4 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.855L0 24l6.335-1.508A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.371l-.36-.214-3.726.887.918-3.638-.235-.374A9.818 9.818 0 1112 21.818z"/></svg>
                    Enviar por WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={handleSendEmail}
                    className="flex-1 inline-flex justify-center items-center gap-2 bg-gradient-to-r from-orange-400 to-orange-200 hover:from-orange-500 hover:to-orange-300 text-orange-900 font-bold px-6 py-4 rounded-xl shadow-lg shadow-orange-500/10 hover:shadow-orange-500/25 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Enviar por Email
                  </button>
                </div>
              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
