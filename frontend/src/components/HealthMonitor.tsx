"use client";

import React, { useState } from 'react';
import { Activity, ShieldAlert, CheckCircle, RefreshCw } from 'lucide-react';

interface LinkHealth {
  alias: string;
  target: string;
  status: string;
  ping: string;
  ssl: string;
  state: 'Healthy' | 'Warning' | 'Critical';
}

const initialHealth: LinkHealth[] = [
  { alias: 'linksphere-ai', target: 'https://github.com/sumith-r/linksphere-ai', status: '200 OK', ping: '14ms', ssl: 'Valid', state: 'Healthy' },
  { alias: 'sumith-profile', target: 'https://www.linkedin.com/in/sumith-r', status: '200 OK', ping: '120ms', ssl: 'Expiring in 2d', state: 'Warning' },
  { alias: 'globe-article', target: 'https://medium.com/@sumith-r/globe-viz', status: 'Redirect Loop', ping: '0ms', ssl: 'Invalid', state: 'Critical' }
];

export default function HealthMonitor() {
  const [healths, setHealths] = useState<LinkHealth[]>(initialHealth);
  const [scanning, setScanning] = useState(false);

  const scanHealth = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setHealths(prev => prev.map(h => {
        if (h.state === 'Healthy') {
          return { ...h, ping: `${Math.floor(Math.random()*15)+5}ms` };
        }
        return h;
      }));
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider">Active channels health</h3>
        <button 
          onClick={scanHealth}
          disabled={scanning}
          className="bg-[#16171a] hover:bg-[#202227] border border-[#1f2226] text-xs font-mono text-white px-3 py-1.5 rounded transition-all flex items-center gap-1.5 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${scanning ? 'animate-spin' : ''}`} />
          {scanning ? 'SCANNING...' : 'SCAN CHANNELS'}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-[#0e1012] border border-[#1f2226] rounded-lg">
          <span className="text-[9px] font-mono text-saas-textMuted uppercase block">Healthy</span>
          <span className="text-xl font-display font-bold text-white mt-1 block">
            {healths.filter(h => h.state === 'Healthy').length}
          </span>
        </div>
        <div className="p-4 bg-[#0e1012] border border-[#1f2226] rounded-lg">
          <span className="text-[9px] font-mono text-saas-textMuted uppercase block">Warning</span>
          <span className="text-xl font-display font-bold text-amber-500 mt-1 block">
            {healths.filter(h => h.state === 'Warning').length}
          </span>
        </div>
        <div className="p-4 bg-[#0e1012] border border-[#1f2226] rounded-lg">
          <span className="text-[9px] font-mono text-saas-textMuted uppercase block">Critical</span>
          <span className="text-xl font-display font-bold text-rose-500 mt-1 block">
            {healths.filter(h => h.state === 'Critical').length}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-[#1f2226] text-saas-textMuted text-[9px] uppercase tracking-wider">
              <th class="py-2.5 px-3">Alias</th>
              <th class="py-2.5 px-3">Target</th>
              <th class="py-2.5 px-3 text-center">State</th>
              <th class="py-2.5 px-3 text-center">SSL</th>
              <th class="py-2.5 px-3 text-center">Ping</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1f2226]">
            {healths.map((h, i) => (
              <tr key={i} className="hover:bg-white/5 transition-colors">
                <td className="py-2.5 px-3 text-[#00f2fe] font-semibold">/{h.alias}</td>
                <td className="py-2.5 px-3 text-saas-textMuted truncate max-w-[150px]">{h.target}</td>
                <td className="py-2.5 px-3 text-center">
                  <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border uppercase ${
                    h.state === 'Healthy' ? 'text-emerald-500 border-emerald-500/20 bg-emerald-500/5' :
                    h.state === 'Warning' ? 'text-amber-500 border-amber-500/20 bg-amber-500/5' :
                    'text-rose-500 border-rose-500/20 bg-rose-500/5'
                  }`}>
                    {h.state}
                  </span>
                </td>
                <td className="py-2.5 px-3 text-center text-white">{h.ssl}</td>
                <td className="py-2.5 px-3 text-center font-bold text-[#00f2fe]">{h.ping}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
