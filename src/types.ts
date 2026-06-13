/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StoryStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  badge: string;
  imageSeed: string;
  environmentalFact: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  location: string;
  tag: string;
  year: string;
  challenge: string;
  solution: string;
  impactResult: string;
  percentageMetric: string;
  metricLabel: string;
}

export type ContainerType = 'municipal' | 'privado' | 'evento';

export interface ContainerModel {
  id: string;
  name: string;
  type: ContainerType;
  description: string;
  capacity: string;
  dimensions: string;
  features: string[];
  colorTheme: string; // 'orange' | 'white' | 'red'
  placementLocation: string;
}

export interface InstallationRequest {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  requestType: 'contenedor' | 'recogida';
  placementType: 'municipal' | 'privado' | 'evento';
  message: string;
  date: string;
  status: 'Pendiente' | 'Aprobado' | 'En Ruta';
}
