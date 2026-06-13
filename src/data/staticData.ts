/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StoryStep, CaseStudy, ContainerModel } from '../types';

export const STORY_STEPS: StoryStep[] = [
  {
    id: 'step-1',
    stepNumber: 1,
    title: 'El Gesto de Reciclar',
    description: 'Un ciudadano introduce sus prendas sin usar en nuestro contenedor metálico reforzado con doble cierre. Disponible tanto en calles municipales como en zonas residenciales, eventos o colegios de toda España.',
    badge: 'Depósito Seguro',
    imageSeed: 'eco-bin',
    environmentalFact: 'El 90% de la ropa que tiramos a la basura podría tener una segunda vida o ser reciclada completamente.'
  },
  {
    id: 'step-2',
    stepNumber: 2,
    title: 'Recogida Logística con Trazabilidad',
    description: 'Nuestra flota optimizada realiza recogidas programadas entre las 9:00 y las 15:00. Las rutas se diseñan y ajustan con sensores inteligentes en los contenedores para reducir la huella de carbono de nuestros camiones de recogida.',
    badge: 'Logística Verde',
    imageSeed: 'eco-truck',
    environmentalFact: 'Optimizar las rutas de recogida evita la emisión de toneladas de CO2 al año.'
  },
  {
    id: 'step-3',
    stepNumber: 3,
    title: 'Clasificación Rigurosa en Yuncler',
    description: 'En nuestras naves centrales de Yuncler (Toledo), cada lote se examina meticulosamente a mano. Clasificamos las piezas según su estado: más del 60% se destina para reutilización directa, y el resto para regeneración de fibras industriales.',
    badge: 'Selección Avanzada',
    imageSeed: 'eco-sorting',
    environmentalFact: 'Seleccionar manualmente garantiza que prendas aptas para donar no acaben trituradas innecesariamente.'
  },
  {
    id: 'step-4',
    stepNumber: 4,
    title: 'Economía Circular en España',
    description: 'Las prendas aptas entran en redes de comercio ético o proyectos benéficos nacionales. Los textiles muy gastados se transforman en hilos, trapos industriales y elementos de aislamiento acústico. El circuito se cierra con cero residuos.',
    badge: 'Impacto Positivo',
    imageSeed: 'eco-cycling',
    environmentalFact: 'Al alargar la vida útil de una camiseta solo 9 meses, se reduce su huella de carbono e hídrica un 25%.'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-1',
    clientName: 'Ayuntamiento de Yuncler',
    location: 'Toledo',
    tag: 'Municipal',
    year: '2024 - 2025',
    challenge: 'Reducir el coste de la tasa provincial de vertederos y frenar el descarte de ropa en la fracción orgánica de residuos.',
    solution: 'Despliegue unificado de contenedores metálicos impermeables de gran volumen en áreas escolares, comerciales y residenciales clave.',
    impactResult: 'Recogida neta de 14,2 toneladas de textiles anuales. El ayuntamiento redujo sus residuos de vertedero en un 18% y ahorró costes cruciales en su presupuesto ambiental.',
    percentageMetric: '85%',
    metricLabel: 'Reducción en vertedero textil'
  },
  {
    id: 'case-2',
    clientName: 'Mancomunidad de Propietarios "El Encinar"',
    location: 'Comunidad de Madrid',
    tag: 'Zonas Privadas',
    year: '2025',
    challenge: 'Vecinos solicitaban puntos limpios accesibles para ropa usada sin degradar la estética visual de la urbanización privada.',
    solution: 'Instalación de contenedores compactos pintados en combinación bicolor naranja y blanco, provistos de anclajes de seguridad integrados y diseño discreto.',
    impactResult: 'Participación activa del 94% de las viviendas. Retirada mensual sin costes para la mancomunidad y trazabilidad demostrada con informes cuatrimestrales de eco-impacto.',
    percentageMetric: '94%',
    metricLabel: 'Participación ciudadana'
  },
  {
    id: 'case-3',
    clientName: 'Centro Logístico y Comercial "La Sagra"',
    location: 'Toledo',
    tag: 'Zonas Privadas',
    year: '2024',
    challenge: 'Integrar sistemas de separación de textil dentro de las políticas ESG del holding, implicando tanto a trabajadores como a visitantes.',
    solution: 'Ubicación de un punto de recogida triple con rotulación informativa de impacto ecológico inmediato (litros de agua ahorrados y kg de CO2 omitidos).',
    impactResult: 'Evitado el desecho directo de 8.900 kg de prendas de uniforme y calzado de descarte. Reciclje del 100% de fibras de algodón para hilos industriales.',
    percentageMetric: '100%',
    metricLabel: 'Circularidad certificada'
  }
];

export const CONTAINER_MODELS: ContainerModel[] = [
  {
    id: 'model-unico',
    name: 'Contenedor Metálico Adaptable Go Reciclajes',
    type: 'municipal',
    description: 'Nuestro único modelo homologado. Un contenedor de metal reforzado con doble cierre y aislamiento estanco que mantiene la ropa protegida de la intemperie. Es completamente versátil: lo instalamos y movemos ágilmente a cualquier punto (calles, eventos, recintos privados o colegios) según se determine.',
    capacity: '250 Litros de volumen',
    dimensions: '115 x 60 x 60 cm (Alto x Ancho x Fondo)',
    features: [
      'Sistema de doble cierre con trampilla basculante',
      'Estructura de metal reforzado con tratamiento impermeable',
      '100% Movible: se monta y reubica de forma flexible según el evento o necesidad',
      'Anclajes sencillos adaptables a cualquier superficie'
    ],
    colorTheme: 'orange',
    placementLocation: 'Calles municipales, urbanizaciones privadas, eventos temporales y colegios'
  }
];
