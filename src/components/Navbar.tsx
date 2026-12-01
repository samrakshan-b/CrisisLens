import React from 'react';
import { ShieldAlert, Radio, Activity, Database, Globe } from 'lucide-react';
import { DisasterIncident } from '../types';

interface NavbarProps {
  incidents: DisasterIncident[];
  activeIncident: DisasterIncident;
  onSelectIncident: (inc: DisasterIncident) => void;
  isLiveAgentActive: boolean;
  onToggleLiveAgent: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  incidents,
  activeIncident,
  onSelectIncident,
  isLiveAgentActive,
  onToggleLiveAgent,
}) => {
  return (
    <header className="bg-zinc-900 border-b border-zinc-800 text-zinc-100 px-4 py-3 flex flex-wrap items-center justify-between gap-4 select-none">
      <div className="flex items-center space-x-3">
        <div className="bg-red-600/20 border border-red-500/40 p-2 rounded-lg flex items-center justify-center">
          <ShieldAlert className="w-6 h-6 text-red-500 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="font-semibold text-base tracking-wide text-zinc-100">CrisisLens AI</h1>
            <span className="text-[10px] font-mono bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-700">
              ISRO / OSM Sync
            </span>
          </div>
          <p className="text-xs text-zinc-400">Agentic Disaster Assessment & Emergency Navigation System</p>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 bg-zinc-800/80 px-3 py-1.5 rounded-lg border border-zinc-700">
          <Globe className="w-4 h-4 text-sky-400" />
          <span className="text-xs text-zinc-400 font-medium">Active Incident:</span>
          <select
            aria-label="Active disaster incident selector"
            value={activeIncident.id}
            onChange={(e) => {
              const found = incidents.find((i) => i.id === e.target.value);
              if (found) onSelectIncident(found);
            }}
            className="bg-zinc-900 text-xs text-zinc-200 border border-zinc-700 rounded px-2 py-1 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500"
          >
            {incidents.map((inc) => (
              <option key={inc.id} value={inc.id}>
                {inc.name} ({inc.disasterType})
              </option>
            ))}
          </select>
        </div>

        <div className="hidden md:flex items-center space-x-2 bg-zinc-800/80 px-3 py-1.5 rounded-lg border border-zinc-700 text-xs">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-zinc-400">Positional Error:</span>
          <span className="font-mono text-emerald-300 font-semibold">&lt; 3.8m</span>
        </div>

        <button
          onClick={onToggleLiveAgent}
          className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
            isLiveAgentActive
              ? 'bg-emerald-600/20 border-emerald-500/50 text-emerald-400'
              : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700'
          }`}
        >
          <Radio className={`w-3.5 h-3.5 ${isLiveAgentActive ? 'animate-pulse text-emerald-400' : 'text-zinc-400'}`} />
          <span>{isLiveAgentActive ? 'Multi-Agent Network Active' : 'Enable Autonomous Agents'}</span>
        </button>
      </div>
    </header>
  );
};
