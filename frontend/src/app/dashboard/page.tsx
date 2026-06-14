"use client";

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Link2, 
  QrCode, 
  Brain, 
  Megaphone, 
  Users, 
  ScrollText, 
  Bell, 
  Sparkles,
  MousePointerClick,
  Eye,
  Globe2,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

// Import subcomponents
import GlobeComponent from '../../components/Globe';
import QRStudioComponent from '../../components/QRStudio';
import ForecastingComponent from '../../components/Forecasting';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [timeStr, setTimeStr] = useState('Loading clock...');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTimeStr(`${now.getUTCFullYear()}-${String(now.getUTCMonth()+1).padStart(2,'0')}-${String(now.getUTCDate()).padStart(2,'0')} ${String(now.getUTCHours()).padStart(2,'0')}:${String(now.getUTCMinutes()).padStart(2,'0')}:${String(now.getUTCSeconds()).padStart(2,'0')} UTC`);
    };
    const interval = setInterval(tick, 1000);
    tick();
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-[#05060b] text-gray-200 font-sans">
      
      {/* SIDEBAR */}
      <aside class="w-64 bg-[#070914] border-r border-[#00f2fe]/10 flex flex-col justify-between shrink-0">
        <div>
          <!-- Logo -->
          <div class="p-6 border-b border-[#00f2fe]/10 flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyber-cyan to-cyber-magenta flex items-center justify-center font-cyber font-black text-black text-xl">
              LS
            </div>
            <div>
              <h1 class="font-cyber font-bold text-lg tracking-wider text-white">LinkSphere</h1>
              <p class="text-[9px] font-cyber tracking-widest text-cyber-cyan/70 uppercase">Your links, your universe</p>
            </div>
          </div>

          <!-- Navigation Links -->
          <nav className="p-4 space-y-1">
            <p className="text-[10px] uppercase font-cyber tracking-widest text-gray-500 px-3 mb-2">Workspace</p>
            
            <button 
              onClick={() => setActiveTab('dashboard')} 
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'dashboard' ? 'bg-gradient-to-r from-cyber-cyan/15 to-transparent border-l-3 border-cyber-cyan text-cyber-cyan' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </button>
            
            <button 
              onClick={() => setActiveTab('links')} 
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'links' ? 'bg-gradient-to-r from-cyber-cyan/15 to-transparent border-l-3 border-cyber-cyan text-cyber-cyan' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Link2 className="w-4 h-4" />
              Link Engine
            </button>

            <button 
              onClick={() => setActiveTab('qr')} 
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'qr' ? 'bg-gradient-to-r from-cyber-cyan/15 to-transparent border-l-3 border-cyber-cyan text-cyber-cyan' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <QrCode className="w-4 h-4" />
              QR Studio
            </button>

            <button 
              onClick={() => setActiveTab('ai')} 
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'ai' ? 'bg-gradient-to-r from-cyber-cyan/15 to-transparent border-l-3 border-cyber-cyan text-cyber-cyan' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Brain className="w-4 h-4 text-cyber-magenta" />
              AI Intelligence
            </button>

            <button 
              onClick={() => setActiveTab('campaigns')} 
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'campaigns' ? 'bg-gradient-to-r from-cyber-cyan/15 to-transparent border-l-3 border-cyber-cyan text-cyber-cyan' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Megaphone className="w-4 h-4" />
              Campaign Tracker
            </button>

            <p className="text-[10px] uppercase font-cyber tracking-widest text-gray-500 px-3 mt-6 mb-2">Management</p>

            <button 
              onClick={() => setActiveTab('teams')} 
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'teams' ? 'bg-gradient-to-r from-cyber-cyan/15 to-transparent border-l-3 border-cyber-cyan text-cyber-cyan' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Users className="w-4 h-4" />
              Team Collab
            </button>

            <button 
              onClick={() => setActiveTab('logs')} 
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'logs' ? 'bg-gradient-to-r from-cyber-cyan/15 to-transparent border-l-3 border-cyber-cyan text-cyber-cyan' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <ScrollText className="w-4 h-4" />
              Audit Logs
            </button>
          </nav>
        </div>

        {/* PROFILE CARD */}
        <div className="p-4 border-t border-[#00f2fe]/10 bg-black/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-cyber-cyan/50 bg-cyber-dark flex items-center justify-center font-cyber text-cyber-cyan font-bold">
              SR
            </div>
            <div>
              <p class="text-xs font-semibold text-white">Sumith R</p>
              <p class="text-[9px] font-cyber text-cyber-cyan uppercase">Premium Tier</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* HEADER */}
        <header className="h-16 bg-[#070914] border-b border-[#00f2fe]/10 flex items-center justify-between px-8 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 text-xs font-cyber text-cyber-cyan border border-cyber-cyan/20 px-2.5 py-1 rounded bg-cyber-cyan/5">
              <span className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-ping"></span>
              API ENDPOINTS ACTIVE
            </span>
            <span className="text-xs text-gray-400 font-mono">{timeStr}</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-1.5 text-gray-400 hover:text-white transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-cyber-magenta rounded-full"></span>
            </button>
            <button className="flex items-center gap-2 bg-[#0b0e1a] border border-cyber-cyan/30 text-xs text-white px-3 py-1.5 rounded font-cyber transition-all">
              <Sparkles className="w-3.5 h-3.5 text-cyber-cyan" />
              AI CACHE OK
            </button>
          </div>
        </header>

        {/* WORKSPACE VIEW (Tabs Switch) */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">

          {/* DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-cyber font-bold tracking-tight text-white">GLOBAL ANALYTICS CONSOLE</h2>
                  <p className="text-xs text-gray-400 mt-1">Real-time visitor mapping, link click logs, and intelligence diagnostics.</p>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="bg-[#080a14]/60 border border-cyber-border rounded-xl p-5 relative">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-cyber tracking-widest text-cyber-cyan uppercase">Total Clicks</span>
                    <MousePointerClick className="w-4 h-4 text-cyber-cyan" />
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-2xl font-cyber font-black text-white">24,198</span>
                    <span className="text-[10px] font-cyber text-emerald-500 font-bold">+12.4%</span>
                  </div>
                </div>

                <div className="bg-[#080a14]/60 border border-cyber-border rounded-xl p-5 relative">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-cyber tracking-widest text-cyber-cyan uppercase">Unique Visitors</span>
                    <Eye className="w-4 h-4 text-cyber-cyan" />
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-2xl font-cyber font-black text-white">18,432</span>
                    <span className="text-[10px] font-cyber text-emerald-500 font-bold">+8.1%</span>
                  </div>
                </div>

                <div className="bg-[#080a14]/60 border border-cyber-border rounded-xl p-5 relative">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-cyber tracking-widest text-cyber-cyan uppercase">Global Reach</span>
                    <Globe2 className="w-4 h-4 text-cyber-cyan" />
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-2xl font-cyber font-black text-white">14</span>
                    <span className="text-[8px] font-cyber text-cyber-cyan border border-cyber-cyan/30 px-1 rounded">Countries</span>
                  </div>
                </div>

                <div className="bg-[#080a14]/60 border border-cyber-border rounded-xl p-5 relative">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-cyber tracking-widest text-cyber-cyan uppercase">Conversion Rate</span>
                    <TrendingUp className="w-4 h-4 text-cyber-cyan" />
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-2xl font-cyber font-black text-white">84.2%</span>
                    <span className="text-[10px] font-cyber text-emerald-500 font-bold">+2.3%</span>
                  </div>
                </div>

                <div className="bg-[#080a14]/60 border border-cyber-magenta/30 rounded-xl p-5 relative">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-cyber tracking-widest text-cyber-magenta uppercase">Shield Layer</span>
                    <ShieldCheck className="w-4 h-4 text-cyber-magenta" />
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-sm font-cyber font-black text-white uppercase">ACTIVE</span>
                    <span className="text-[8px] font-cyber text-cyber-magenta border border-cyber-magenta/30 px-1 rounded">SECURE</span>
                  </div>
                </div>
              </div>

              {/* 3D globe and graphs subcomponents */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-[#080a14]/60 border border-cyber-border rounded-xl p-6 h-[500px] flex flex-col">
                  <h3 className="text-xs font-cyber tracking-widest text-cyber-cyan uppercase mb-4">Interactive 3D Traffic Globe</h3>
                  <div className="flex-1 rounded-lg bg-black/40 overflow-hidden relative border border-white/5">
                    <GlobeComponent />
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#080a14]/60 border border-cyber-border rounded-xl p-6 h-[500px] flex flex-col">
                  <h3 className="text-xs font-cyber tracking-widest text-cyber-cyan uppercase mb-4">Traffic Attribution Model</h3>
                  <div className="flex-1 rounded-lg bg-black/40 p-4 border border-white/5">
                    <ForecastingComponent />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LINK ENGINE TAB */}
          {activeTab === 'links' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-cyber font-bold text-white uppercase">Smart URL Engine</h2>
              <div className="bg-[#080a14]/60 border border-cyber-border rounded-xl p-6">
                <p className="text-sm text-gray-400 mb-4">Routing rule builder configuration console.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase font-cyber text-gray-400 mb-1">Destination URL</label>
                    <input type="text" placeholder="https://amazon.in/product/..." className="w-full bg-[#0a0c18] border border-[#00f2fe]/20 rounded p-2 text-xs text-white" />
                  </div>
                  <button className="bg-gradient-to-r from-cyber-cyan to-cyber-magenta text-black font-cyber font-bold tracking-widest text-xs p-3 rounded">GENERATE LINK</button>
                </div>
              </div>
            </div>
          )}

          {/* QR STUDIO TAB */}
          {activeTab === 'qr' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-cyber font-bold text-white uppercase">QR Studio</h2>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 bg-[#080a14]/60 border border-cyber-border rounded-xl p-6">
                  <QRStudioComponent />
                </div>
              </div>
            </div>
          )}

          {/* FALLBACK TABS */}
          {['ai', 'campaigns', 'teams', 'logs'].includes(activeTab) && (
            <div className="bg-[#080a14]/60 border border-cyber-border rounded-xl p-8 text-center">
              <Brain className="w-12 h-12 text-cyber-cyan animate-pulse mx-auto mb-4" />
              <h3 className="text-md font-cyber text-white uppercase">Console Module Active</h3>
              <p className="text-xs text-gray-400 mt-2 font-mono">Module '{activeTab}' is currently synchronizing with database cluster. Standby...</p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
