import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DATA = [
  { name: 'Mon', cost: 12.50 },
  { name: 'Tue', cost: 18.20 },
  { name: 'Wed', cost: 15.00 },
  { name: 'Thu', cost: 22.40 },
  { name: 'Fri', cost: 28.10 },
  { name: 'Sat', cost: 35.50 },
  { name: 'Sun', cost: 32.00 },
];

interface CreditUsageChartProps {
  isDarkMode: boolean;
}

const CreditUsageChart: React.FC<CreditUsageChartProps> = ({ isDarkMode }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-none h-full">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Daily Credit Usage ($)</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={DATA}>
            <defs>
              <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#334155" : "#e2e8f0"} />
            <XAxis dataKey="name" stroke={isDarkMode ? "#94a3b8" : "#64748b"} />
            <YAxis stroke={isDarkMode ? "#94a3b8" : "#64748b"} />
            <Tooltip 
              formatter={(value: number) => [`$${value.toFixed(2)}`, 'Cost']}
              contentStyle={{ 
                backgroundColor: isDarkMode ? '#1e293b' : '#ffffff', 
                borderColor: isDarkMode ? '#334155' : '#e2e8f0', 
                color: isDarkMode ? '#fff' : '#0f172a' 
              }}
            />
            <Area type="monotone" dataKey="cost" stroke="#10b981" fillOpacity={1} fill="url(#colorCost)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CreditUsageChart;