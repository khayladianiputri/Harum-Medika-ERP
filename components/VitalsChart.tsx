import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Vitals } from '../types';

interface VitalsChartProps {
  data: Vitals[];
}

const VitalsChart: React.FC<VitalsChartProps> = ({ data }) => {
  return (
    <div className="h-[300px] w-full bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
      <h4 className="text-sm font-semibold text-slate-700 mb-4 px-2">Real-time Vitals Monitoring</h4>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 0,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="time" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748b', fontSize: 12 }}
            dy={10}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748b', fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Line 
            type="monotone" 
            dataKey="systolic" 
            stroke="#4f46e5" 
            strokeWidth={3}
            dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
            name="Systolic BP"
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="diastolic" 
            stroke="#818cf8" 
            strokeWidth={3}
            strokeDasharray="5 5"
            dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
            name="Diastolic BP"
          />
          <Line 
            type="monotone" 
            dataKey="heartRate" 
            stroke="#ef4444" 
            strokeWidth={2}
            dot={false}
            name="Heart Rate (BPM)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VitalsChart;