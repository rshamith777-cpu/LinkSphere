"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Globe, Link2, Sparkles, Shield, ChevronRight, Play } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05060b] text-gray-200 font-sans relative overflow-hidden">
      
      {/* Background Neon Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-radial-gradient from-cyber-lightCyan to-transparent opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-radial-gradient from-cyber-lightMagenta to-transparent opacity-40 blur-3xl pointer-events-none" />

      {/* Cyber Grid background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]" 
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 242, 254, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 254, 0.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* Navigation Header */}
      <header className="border-b border-[#00f2fe]/10 bg-black/40 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyber-cyan to-cyber-magenta flex items-center justify-center font-cyber font-black text-black text-xl shadow-[0_0_15px_rgba(0,242,254,0.4)]">
              LS
            </div>
            <div>
              <span className="font-cyber font-bold text-lg tracking-wider text-white">LinkSphere</span>
              <span className="block text-[8px] font-cyber text-cyber-cyan tracking-widest uppercase">Your links. Your universe.</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#features" className="hover:text-cyber-cyan transition-colors">Features</a>
            <a href="#analytics" className="hover:text-cyber-cyan transition-colors">Globe Analytics</a>
            <a href="#ai" className="hover:text-cyber-cyan transition-colors">AI Forecasting</a>
            <a href="#pricing" className="hover:text-cyber-cyan transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/dashboard" 
              className="bg-gradient-to-r from-cyber-cyan/10 to-cyber-magenta/10 hover:from-cyber-cyan/20 hover:to-cyber-magenta/20 border border-cyber-cyan/30 text-xs font-cyber tracking-wider text-white px-4 py-2.5 rounded transition-all duration-200"
            >
              LAUNCH CONSOLE
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 pt-24 pb-20 z-10 flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 text-xs font-cyber text-cyber-cyan border border-cyber-cyan/30 px-3 py-1.5 rounded-full bg-cyber-cyan/5 mb-8 tracking-wider">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-cyber-magenta" />
          THE NEXT GENERATION OF LINK INTELLIGENCE IS HERE
        </span>
        
        <h1 className="text-4xl md:text-7xl font-cyber font-extrabold text-white tracking-tight leading-none max-w-4xl">
          YOUR LINKS. <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-blue-400 to-cyber-magenta drop-shadow-[0_0_15px_rgba(0,242,254,0.25)]">
            YOUR UNIVERSE.
          </span>
        </h1>

        <p className="mt-8 text-gray-400 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
          Go beyond simple URL shortening. Transform every click into real-time 3D global analytics, predictive traffic forecasts, and customized branding.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link 
            href="/dashboard"
            className="w-full sm:w-auto bg-gradient-to-r from-cyber-cyan to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-cyber font-bold tracking-widest text-sm px-8 py-4 rounded shadow-[0_0_20px_rgba(0,242,254,0.3)] transition-all duration-200 flex items-center justify-center gap-2"
          >
            GET STARTED FREE <ArrowRight className="w-4 h-4" />
          </Link>
          <a 
            href="#demo"
            className="w-full sm:w-auto border border-white/10 hover:border-cyber-cyan bg-white/5 px-8 py-4 rounded font-cyber text-sm tracking-wider text-white transition-all flex items-center justify-center gap-2"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> WATCH DEMO
          </a>
        </div>

        {/* Floating preview grid */}
        <div className="mt-20 w-full max-w-5xl bg-[#080a14]/60 border border-[#00f2fe]/10 rounded-2xl p-4 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur relative">
          <div className="absolute top-[-1px] left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#00f2fe]/40 to-transparent" />
          <div className="flex items-center gap-2 border-b border-white/5 pb-4 mb-4">
            <span className="w-3 h-3 rounded-full bg-rose-500" />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-xs font-mono text-gray-500 ml-2">linksphere.app/console</span>
          </div>
          <div className="bg-black/60 rounded-xl aspect-[16/9] flex items-center justify-center border border-white/5 overflow-hidden relative">
            <div className="absolute inset-0 flex flex-col justify-center items-center bg-[#070914] p-8">
              <Globe className="w-16 h-16 text-cyber-cyan animate-spin-slow mb-4 opacity-50" />
              <p className="font-cyber text-xs tracking-widest text-cyber-cyan">3D GLOBAL PIPELINE READY</p>
              <p className="text-[10px] text-gray-500 font-mono mt-1">Visit console to interact with the live dashboard</p>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Selling Point Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-cyber tracking-widest text-cyber-cyan uppercase">Unique Selling Point</h2>
          <p className="text-2xl md:text-4xl font-cyber font-bold text-white mt-2">BEYOND URL SHORTENING</p>
          <p className="text-gray-400 mt-4 text-sm">Most shorteners log clicks. LinkSphere maps the universe.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-[#080a14]/60 border border-white/5 p-8 rounded-xl hover:border-cyber-cyan/30 transition-all duration-300 relative group">
            <div className="w-12 h-12 rounded-lg bg-cyber-lightCyan border border-cyber-cyan/20 flex items-center justify-center mb-6">
              <Link2 className="w-6 h-6 text-cyber-cyan" />
            </div>
            <h3 className="text-lg font-cyber font-bold text-white group-hover:text-cyber-cyan transition-colors">Smart URL Engine</h3>
            <p className="text-gray-400 mt-4 text-sm leading-relaxed">
              Create temporary links, custom aliases, password protected transfers, and customize campaign tracking.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#080a14]/60 border border-white/5 p-8 rounded-xl hover:border-cyber-cyan/30 transition-all duration-300 relative group">
            <div className="w-12 h-12 rounded-lg bg-cyber-lightMagenta border border-cyber-magenta/20 flex items-center justify-center mb-6">
              <Globe className="w-6 h-6 text-cyber-magenta" />
            </div>
            <h3 className="text-lg font-cyber font-bold text-white group-hover:text-cyber-magenta transition-colors">Globe Analytics</h3>
            <p className="text-gray-400 mt-4 text-sm leading-relaxed">
              Visualize traffic pipelines in 3D. Click country hubs to analyze conversions, peak hours, and device attributions.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#080a14]/60 border border-white/5 p-8 rounded-xl hover:border-cyber-cyan/30 transition-all duration-300 relative group">
            <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-amber-500" />
            </div>
            <h3 className="text-lg font-cyber font-bold text-white group-hover:text-amber-500 transition-colors">AI Forecaster</h3>
            <p className="text-gray-400 mt-4 text-sm leading-relaxed">
              Deploy scikit-learn models directly in the pipeline. Forecast tomorrow's loads and next week's click distributions automatically.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/40 py-12 relative z-10 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-cyber font-bold text-white">LS</span>
            <span className="font-mono">© 2026 LinkSphere Technologies Inc.</span>
          </div>
          <div className="flex gap-6 font-mono">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
