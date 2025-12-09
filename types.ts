export enum TriageStatus {
  CRITICAL = 'Critical',
  URGENT = 'Urgent',
  STABLE = 'Stable',
}

export interface Vitals {
  time: string;
  systolic: number;
  diastolic: number;
  heartRate: number;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  triageStatus: TriageStatus;
  waitTimeMinutes: number;
  complaint: string;
  vitalsHistory: Vitals[];
  lastVisit: string;
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  stockLevel: number;
  safetyStock: number;
  unit: string;
  expiryDate: string;
  batchNumber: string;
  predictedDemandNextMonth: number; // AI Field
}

export enum ModuleView {
  DASHBOARD = 'DASHBOARD',
  PHARMACY = 'PHARMACY',
  FINANCE = 'FINANCE',
}