"use client";

import React, { useState } from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { Sparkles, Play } from 'lucide-react';

const historicalData = [
  { day: 'Mon', clicks: 1800, type: 'history' },
  { day: 'Tue', clicks: 2400, type: 'history' },
  { day: 'Wed', clicks: 2900, type: 'history' },
  { day: 'Thu', clicks: 3100, type: 'history' },
  { day: 'Fri', clicks: 3900, type: 'history' },
  { day: 'Sat', clicks: 4800, type: 'history' },
  { day: 'Sun', clicks: 5298, type: 'history' },
];

const forecastData = [
  ...historicalData,
  { day: 'Mon*', clicks: 5800, type: 'forecast' },
  { day: 'Tue*', clicks: 6400, type: 'forecast' },
  { day: 'Wed*', clicks: 7100, type: 'forecast' },
];

export default function Forecasting() {
  const [data, setData] = useState(historicalData);
  const [mode, setMode] = useState('historical');

  const runModel = () => {
    setData(forecastData);
    setMode('forecast');
  };

  return (
    <div className="space-y-4 h-full flex flex-col justify-between">
      <div className="flex justify-between items-center">
        <div>
          <span className="text-[10px] font-cyber text-cyber-cyan uppercase block">ATTRIBUTION PIPELINE</span>
          <span className="text-[9px] text-gray-500 font-mono">Simulating Scikit-learn Linear Forecast</span>
        </div>
        <button 
          onClick={runModel} 
          disabled={mode === 'forecast'}
          className="bg-cyber-lightMagenta hover:bg-cyber-magenta/25 border border-cyber-magenta/30 text-cyber-magenta font-cyber text-[10px] px-2.5 py-1 rounded transition-all flex items-center gap-1.5 disabled:opacity-50"
        >
          <Play className="w-3 h-3 fill-current" /> RUN MODEL
        </button>
      </div>

      <div className="flex-1 w-full h-[220px] bg-black/20 p-1 rounded border border-white/5">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="day" stroke="rgba(255,255,255,0.4)" tick={{ fontSize: 9, fontFamily: 'monospace' }} />
            <YAxis stroke="rgba(255,255,255,0.4)" tick={{ fontSize: 9, fontFamily: 'monospace' }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#070914', borderColor: '#00f2fe', borderRadius: '8px' }}
              labelStyle={{ color: '#fff', fontSize: '10px', fontFamily: 'monospace' }}
              itemStyle={{ color: '#00f2fe', fontSize: '11px', fontFamily: 'monospace' }}
            />
            <Line 
              type="monotone" 
              dataKey="clicks" 
              stroke="#00f2fe" 
              strokeWidth={2}
              dot={{ r: 3, fill: '#00f2fe' }}
              activeDot={{ r: 5 }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="p-3 bg-cyber-dark/60 rounded border border-cyber-cyan/15 flex items-center justify-between text-xs shrink-0">
        <div>
          <p className="text-[9px] uppercase tracking-wider text-gray-400 font-cyber">Simulated Predictions</p>
          <p className="font-cyber font-bold text-white mt-0.5">
            {mode === 'forecast' ? '12,200 clicks predicted next 3 days' : 'Train regression model to preview.'}
          </p>
        </div>
        <span className="text-[9px] font-cyber border border-cyber-cyan/30 text-cyber-cyan bg-cyber-cyan/5 px-2 py-0.5 rounded">
          R²: 0.941
        </span>
      </div>
    </div>
  );
}
