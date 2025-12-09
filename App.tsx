import React, { useState } from 'react';
import { 
  ClipboardList, 
  FlaskConical, 
  ChevronRight, 
  MoreHorizontal,
  Calendar
} from 'lucide-react';
import Layout from './components/Layout';
import PatientCard from './components/PatientCard';
import VitalsChart from './components/VitalsChart';
import MedicineInventory from './components/MedicineInventory';
import { MOCK_PATIENTS, MOCK_INVENTORY } from './constants';
import { ModuleView, Patient } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ModuleView>(ModuleView.DASHBOARD);
  const [selectedPatient, setSelectedPatient] = useState<Patient>(MOCK_PATIENTS[0]);

  return (
    <Layout currentView={currentView} onChangeView={setCurrentView}>
      
      {/* ---------------- DOCTOR'S DASHBOARD ---------------- */}
      {currentView === ModuleView.DASHBOARD && (
        <div className="grid grid-cols-12 gap-8 h-[calc(100vh-8rem)]">
          
          {/* Left Column: Patient Queue */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg text-slate-800">Waiting Queue</h3>
              <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-lg text-xs font-bold">
                {MOCK_PATIENTS.length} Active
              </span>
            </div>
            
            <div className="space-y-4 overflow-y-auto pr-2 pb-4">
              {MOCK_PATIENTS.map((patient) => (
                <PatientCard 
                  key={patient.id} 
                  patient={patient} 
                  isSelected={selectedPatient.id === patient.id}
                  onClick={() => setSelectedPatient(patient)}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Patient Detail & Work Area */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6 overflow-y-auto pb-8">
            {/* Header Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex justify-between items-start">
              <div className="flex gap-4">
                <div className="h-16 w-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-2xl border border-indigo-100">
                  {selectedPatient.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">{selectedPatient.name}</h2>
                  <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                    <span>{selectedPatient.age} years</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full" />
                    <span>{selectedPatient.gender === 'F' ? 'Female' : 'Male'}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full" />
                    <span>ID: {selectedPatient.id}</span>
                  </div>
                </div>
              </div>
              <button className="p-2 hover:bg-slate-50 rounded-full text-slate-400 hover:text-indigo-600 transition-colors">
                <MoreHorizontal />
              </button>
            </div>

            {/* Vitals & Quick Stats */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
               <VitalsChart data={selectedPatient.vitalsHistory} />
               
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Last Visit</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Calendar className="text-indigo-500" size={20} />
                      <span className="text-lg font-semibold text-slate-700">{selectedPatient.lastVisit}</span>
                    </div>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                     <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Wait Time</p>
                     <div className="flex items-center gap-2 mt-2">
                        <span className="text-2xl font-bold text-slate-800">{selectedPatient.waitTimeMinutes}</span>
                        <span className="text-sm text-slate-500">minutes</span>
                     </div>
                  </div>
                  
                  {/* Quick Actions Panel */}
                  <div className="col-span-2 bg-indigo-50/50 p-5 rounded-2xl border border-indigo-100 border-dashed flex items-center justify-between">
                     <div>
                        <h4 className="font-semibold text-indigo-900">Quick Actions</h4>
                        <p className="text-xs text-indigo-600/70">Common tasks for this patient</p>
                     </div>
                     <div className="flex gap-2">
                        <button className="bg-white text-indigo-600 px-4 py-2 rounded-xl text-sm font-medium shadow-sm hover:shadow border border-indigo-100 flex items-center gap-2 transition-all">
                           <FlaskConical size={16} /> Labs
                        </button>
                        <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-md shadow-indigo-200 hover:bg-indigo-700 flex items-center gap-2 transition-all">
                           <ClipboardList size={16} /> Prescribe
                        </button>
                     </div>
                  </div>
               </div>
            </div>

            {/* Diagnosis / Notes Area */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex-1 min-h-[200px]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg text-slate-800">Clinical Notes</h3>
                <span className="text-xs text-slate-400">Auto-saved 2m ago</span>
              </div>
              <textarea 
                className="w-full h-full min-h-[150px] resize-none outline-none text-slate-600 placeholder:text-slate-300"
                placeholder="Start typing examination notes, diagnosis, or treatment plan..."
                defaultValue={`Patient presents with ${selectedPatient.complaint.toLowerCase()}. Vitals are stable but require monitoring.`}
              />
              <div className="flex justify-end mt-4 pt-4 border-t border-slate-100">
                <button className="flex items-center gap-2 text-indigo-600 font-medium text-sm hover:gap-3 transition-all">
                  Sign & Finalize Consultation <ChevronRight size={16} />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ---------------- PHARMACY / INVENTORY VIEW ---------------- */}
      {currentView === ModuleView.PHARMACY && (
        <div className="animate-fade-in">
           <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Inventory Intelligence</h1>
                <p className="text-slate-500">AI-Powered Procurement & Stock Management</p>
              </div>
              <div className="flex gap-3">
                 <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50">
                    Stock History
                 </button>
                 <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all">
                    + New Purchase Order
                 </button>
              </div>
           </div>

           <MedicineInventory inventory={MOCK_INVENTORY} />
        </div>
      )}

    </Layout>
  );
};

export default App;