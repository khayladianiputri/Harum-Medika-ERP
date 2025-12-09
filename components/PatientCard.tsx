import React from 'react';
import { Clock, AlertCircle } from 'lucide-react';
import { Patient, TriageStatus } from '../types';

interface PatientCardProps {
  patient: Patient;
  isSelected: boolean;
  onClick: () => void;
}

const PatientCard: React.FC<PatientCardProps> = ({ patient, isSelected, onClick }) => {
  const getStatusColor = (status: TriageStatus) => {
    switch (status) {
      case TriageStatus.CRITICAL: return 'bg-red-100 text-red-700 border-red-200';
      case TriageStatus.URGENT: return 'bg-amber-100 text-amber-700 border-amber-200';
      case TriageStatus.STABLE: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <div 
      onClick={onClick}
      className={`
        p-4 rounded-2xl border cursor-pointer transition-all duration-200 relative overflow-hidden group
        ${isSelected 
          ? 'bg-white border-indigo-500 ring-4 ring-indigo-50 shadow-lg z-10' 
          : 'bg-white/40 border-slate-200 hover:bg-white hover:border-indigo-200 hover:shadow-md'}
      `}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold text-slate-800">{patient.name}</h3>
          <p className="text-xs text-slate-500">ID: {patient.id} • {patient.age}yo • {patient.gender}</p>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(patient.triageStatus)}`}>
          {patient.triageStatus}
        </span>
      </div>
      
      <p className="text-sm text-slate-600 line-clamp-1 mb-3">{patient.complaint}</p>
      
      <div className="flex items-center gap-1 text-xs text-slate-400">
        <Clock size={12} />
        <span>Waiting: {patient.waitTimeMinutes} mins</span>
      </div>

      {isSelected && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />
      )}
    </div>
  );
};

export default PatientCard;