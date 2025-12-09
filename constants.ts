import { Medicine, Patient, TriageStatus } from './types';

export const MOCK_PATIENTS: Patient[] = [
  {
    id: 'P-1024',
    name: 'Sarah Jenkins',
    age: 34,
    gender: 'F',
    triageStatus: TriageStatus.URGENT,
    waitTimeMinutes: 12,
    complaint: 'Severe abdominal pain, nausea',
    lastVisit: '2023-11-15',
    vitalsHistory: [
      { time: '09:00', systolic: 135, diastolic: 85, heartRate: 98 },
      { time: '09:15', systolic: 138, diastolic: 88, heartRate: 102 },
      { time: '09:30', systolic: 140, diastolic: 90, heartRate: 105 },
      { time: '09:45', systolic: 136, diastolic: 86, heartRate: 100 },
    ],
  },
  {
    id: 'P-1025',
    name: 'Michael Chen',
    age: 62,
    gender: 'M',
    triageStatus: TriageStatus.STABLE,
    waitTimeMinutes: 45,
    complaint: 'Routine cardiac follow-up',
    lastVisit: '2024-04-02',
    vitalsHistory: [
      { time: '08:30', systolic: 120, diastolic: 80, heartRate: 72 },
      { time: '09:00', systolic: 122, diastolic: 81, heartRate: 74 },
      { time: '09:30', systolic: 118, diastolic: 79, heartRate: 70 },
    ],
  },
  {
    id: 'P-1026',
    name: 'Emma Thompson',
    age: 28,
    gender: 'F',
    triageStatus: TriageStatus.CRITICAL,
    waitTimeMinutes: 2,
    complaint: 'Allergic reaction, difficulty breathing',
    lastVisit: '2022-01-10',
    vitalsHistory: [
      { time: '09:40', systolic: 90, diastolic: 60, heartRate: 120 },
      { time: '09:45', systolic: 85, diastolic: 55, heartRate: 125 },
    ],
  },
];

export const MOCK_INVENTORY: Medicine[] = [
  {
    id: 'MED-001',
    name: 'Paracetamol 500mg',
    category: 'Analgesic',
    stockLevel: 1200,
    safetyStock: 500,
    unit: 'Tablets',
    expiryDate: '2025-12-31',
    batchNumber: 'B-2921',
    predictedDemandNextMonth: 1500, // AI Prediction: High demand
  },
  {
    id: 'MED-002',
    name: 'Amoxicillin 250mg',
    category: 'Antibiotic',
    stockLevel: 300,
    safetyStock: 400,
    unit: 'Capsules',
    expiryDate: '2024-08-15', // Near expiry
    batchNumber: 'B-9912',
    predictedDemandNextMonth: 450,
  },
  {
    id: 'MED-003',
    name: 'Insulin Glargine',
    category: 'Diabetic',
    stockLevel: 50,
    safetyStock: 45,
    unit: 'Vials',
    expiryDate: '2025-06-20',
    batchNumber: 'B-7721',
    predictedDemandNextMonth: 55,
  },
  {
    id: 'MED-004',
    name: 'Atorvastatin 10mg',
    category: 'Cardiovascular',
    stockLevel: 2000,
    safetyStock: 1000,
    unit: 'Tablets',
    expiryDate: '2026-01-01',
    batchNumber: 'B-1102',
    predictedDemandNextMonth: 1200,
  },
];
