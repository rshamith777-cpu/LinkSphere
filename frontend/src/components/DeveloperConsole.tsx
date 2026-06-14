"use client";

import React, { useState } from 'react';
import { Terminal, Copy, Key, RefreshCw } from 'lucide-react';

export default function DeveloperConsole() {
  const [apiKey, setApiKey] = useState('ls_live_c18f3a9e701db543e');

  const rotateKey = () => {
    const chars = 'abcdef0123456789';
    let newKey = 'ls_live_';
    for (let i = 0; i < 16; i++) {
      newKey += chars[Math.floor(Math.random() * chars.length)];
    }
    setApiKey(newKey);
  };

  const copyKey = () => {
    navigator.clipboard.writeText(apiKey);
    alert("API Key copied to clipboard.");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-[#0e1012] border border-[#1f2226] rounded-xl">
      <div className="space-y-4">
        <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider">Credentials manager</h3>
        <p className="text-xs text-saas-textMuted leading-relaxed">
          API Keys authenticate programmatic client libraries querying LinkSphere redirection endpoints. Protect this key.
        </p>

        <div className="space-y-3">
          <div>
            <label className="block text-[9px] font-mono text-saas-textMuted uppercase mb-1">Active Secret Token</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                readOnly 
                value={apiKey} 
                className="w-full bg-[#08090a] border border-[#1f2226] rounded p-2 text-xs font-mono text-[#00f2fe]" 
              />
              <button 
                onClick={copyKey}
                className="bg-[#16171a] hover:bg-[#202227] border border-[#1f2226] px-3 rounded text-xs text-white font-mono flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <button 
            onClick={rotateKey}
            className="w-full bg-white hover:bg-gray-100 text-black font-mono font-bold tracking-wider text-xs p-2.5 rounded transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" /> ROTATE SECRET KEY
          </button>
        </div>
      </div>

      <div className="space-y-4 flex flex-col justify-between">
        <div>
          <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider">integration hook</h3>
          <div className="bg-[#08090a] border border-[#1f2226] p-3 rounded font-mono text-[10px] text-[#00f2fe] overflow-x-auto mt-2 leading-relaxed">
            <span className="text-saas-textMuted"># Query redirect stats using cURL</span><br/>
            curl -X GET "https://api.linksphere.app/v1/analytics/link/github-core" \<br/>
            &nbsp;&nbsp;-H "Authorization: Bearer {apiKey}"
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-500 bg-emerald-500/5 border border-emerald-500/20 p-2 rounded">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span>Webhook Server: Active listener connection</span>
        </div>
      </div>
    </div>
  );
}
