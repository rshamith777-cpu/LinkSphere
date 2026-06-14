"use client";

import React, { useState } from 'react';
import { Route, Play, UserCheck, Shield, Key, FileCheck } from 'lucide-react';

interface Event {
  time: string;
  action: string;
}

interface Journey {
  id: string;
  ip: string;
  location: string;
  device: string;
  browser: string;
  events: Event[];
}

const mockJourneys: Journey[] = [
  {
    id: "SESSION #291",
    ip: "106.51.78.120",
    location: "Bangalore, India",
    device: "Mobile (Android)",
    browser: "Chrome Mobile",
    events: [
      { time: '10:03:02 AM', action: 'Clicked redirect URL linksphere.app/linksphere-ai' },
      { time: '10:03:04 AM', action: 'WAF Rate limiter check: authorized' },
      { time: '10:03:05 AM', action: 'SSL Handshake verification complete' },
      { time: '10:03:06 AM', action: 'Redirected to destination Github Repo' },
      { time: '10:05:40 AM', action: 'Triggered UTM Conversion Target: Joined Waitlist' }
    ]
  },
  {
    id: "SESSION #290",
    ip: "172.56.21.90",
    location: "California, USA",
    device: "Desktop (macOS)",
    browser: "Safari Desktop",
    events: [
      { time: '09:44:11 AM', action: 'Clicked redirect URL linksphere.app/sumith-profile' },
      { time: '09:44:13 AM', action: 'Password verification check required' },
      { time: '09:44:20 AM', action: 'Password validated successfully' },
      { time: '09:44:21 AM', action: 'Redirected to destination LinkedIn Profile' }
    ]
  }
];

export default function JourneyReplay() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeJourney = mockJourneys[selectedIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[500px]">
      {/* Session list */}
      <div className="lg:col-span-5 overflow-y-auto space-y-3 pr-2">
        <h4 className="text-[10px] font-mono text-saas-textMuted uppercase mb-2">Visitor Streams</h4>
        {mockJourneys.map((j, idx) => (
          <div 
            key={j.id}
            onClick={() => setSelectedIdx(idx)}
            className={`p-4 rounded-lg border transition-all cursor-pointer ${
              idx === selectedIdx ? 'bg-[#16181b] border-[#00f2fe]' : 'bg-[#0e1012] border-[#1f2226] hover:border-[#2d3138]'
            }`}
          >
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-semibold text-white font-mono">{j.id}</span>
              <span className="text-[9px] font-mono text-saas-textMuted">{j.location}</span>
            </div>
            <div className="text-[10px] font-mono text-saas-textMuted">
              {j.browser} • Events: {j.events.length}
            </div>
          </div>
        ))}
      </div>

      {/* Timeline display */}
      <div className="lg:col-span-7 flex flex-col h-full bg-[#0e1012] border border-[#1f2226] rounded-lg p-5">
        <div className="border-b border-[#1f2226] pb-3 mb-4 shrink-0">
          <h4 className="text-xs font-display font-semibold text-white">JOURNEY ATTRIBUTION MAP</h4>
          <p className="text-[10px] text-saas-textMuted mt-0.5 font-mono">
            {activeJourney.location} • {activeJourney.device} ({activeJourney.ip})
          </p>
        </div>

        <div className="flex-1 overflow-y-auto pl-4 space-y-4 border-l border-[#1f2226] ml-2">
          {activeJourney.events.map((ev, i) => (
            <div key={i} className="relative">
              <span className={`absolute -left-[24px] top-1 w-3 h-3 rounded-full border border-[#1f2226] ${
                i === 0 ? 'bg-[#00f2fe]' : i === activeJourney.events.length - 1 ? 'bg-[#bd00ff]' : 'bg-gray-600'
              }`} />
              <div className="bg-[#08090a]/40 border border-[#1f2226] p-3 rounded">
                <span className="text-[9px] font-mono text-saas-textMuted">{ev.time}</span>
                <p className="text-xs font-mono text-white mt-0.5">{ev.action}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
