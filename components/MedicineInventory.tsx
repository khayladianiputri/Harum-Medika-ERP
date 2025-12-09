import React from 'react';
import { TrendingUp, AlertTriangle, CheckCircle, Package } from 'lucide-react';
import { Medicine } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface MedicineInventoryProps {
  inventory: Medicine[];
}

const MedicineInventory: React.FC<MedicineInventoryProps> = ({ inventory }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Inventory Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-semibold text-lg text-slate-800">Pharmacy Stock Ledger</h3>
            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800">Export Report</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-medium">Medicine Name</th>
                  <th className="px-6 py-4 font-medium">Batch / Expiry</th>
                  <th className="px-6 py-4 font-medium text-right">Stock</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">AI Demand Forecast</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inventory.map((item) => {
                   const isLowStock = item.stockLevel < item.safetyStock;
                   const isHighDemand = item.predictedDemandNextMonth > item.stockLevel;
                   
                   return (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">{item.name}</div>
                        <div className="text-xs text-slate-400">{item.category} • {item.unit}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-slate-600">{item.batchNumber}</div>
                        <div className="text-xs text-slate-400">{item.expiryDate}</div>
                      </td>
                      <td className="px-6 py-4 text-right font-mono text-slate-700">
                        {item.stockLevel.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        {isLowStock ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-100">
                            <AlertTriangle size={12} /> Low Stock
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                            <CheckCircle size={12} /> Adequate
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <span className={`font-medium ${isHighDemand ? 'text-amber-600' : 'text-slate-600'}`}>
                            {item.predictedDemandNextMonth.toLocaleString()}
                          </span>
                          {isHighDemand && <TrendingUp size={14} className="text-amber-500" />}
                        </div>
                        {isHighDemand && (
                           <div className="text-[10px] text-amber-600 mt-1">
                             Forecast exceeds stock
                           </div>
                        )}
                      </td>
                    </tr>
                   );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Forecasting Widget */}
        <div className="bg-indigo-900 text-white rounded-3xl p-6 shadow-xl shadow-indigo-200 relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-800/50 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
          
          <div className="relative z-10 mb-6">
            <div className="flex items-center gap-2 mb-2 text-indigo-200">
              <TrendingUp size={18} />
              <span className="text-xs font-semibold uppercase tracking-wider">Vertex AI Prediction</span>
            </div>
            <h3 className="text-2xl font-bold">Demand Spike Alert</h3>
            <p className="text-indigo-200 text-sm mt-2">
              Based on historical usage and seasonal analysis, Paracetamol demand is projected to increase by 25% next month.
            </p>
          </div>

          <div className="flex-1 min-h-[150px] relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inventory.slice(0, 3)}>
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.1)'}}
                  contentStyle={{ backgroundColor: '#1e1b4b', borderColor: '#4338ca', color: '#fff', borderRadius: '8px' }}
                />
                <XAxis dataKey="name" tick={{fill: '#c7d2fe', fontSize: 10}} interval={0} />
                <Bar dataKey="stockLevel" name="Current Stock" fill="#818cf8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="predictedDemandNextMonth" name="AI Forecast" fill="#fbbf24" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <button className="mt-6 w-full py-3 bg-white text-indigo-900 rounded-xl font-semibold text-sm hover:bg-indigo-50 transition-colors relative z-10 flex items-center justify-center gap-2">
             <Package size={16} />
             Auto-Generate Purchase Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default MedicineInventory;