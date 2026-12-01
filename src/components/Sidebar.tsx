import React from 'react';
import { Map, Cpu, Video, Navigation, FileSpreadsheet, ShieldAlert } from 'lucide-react';

export type TabType = 'map' | 'agents' | 'inspector' | 'routing' | 'resources';

interface SidebarProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  severityScore: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onSelectTab, severityScore }) => {
  const tabs = [
    { id: 'map' as TabType, label: 'Command Map & OSM', icon: Map, badge: 'OSM' },
    { id: 'agents' as TabType, label: 'Agentic AI Pipeline', icon: Cpu, badge: '5 Agents' },
    { id: 'inspector' as TabType, label: 'UAV / Satellite Lab', icon: Video, badge: 'Vision' },
    { id: 'routing' as TabType, label: 'Route Optimization', icon: Navigation, badge: 'Avoid Block' },
    { id: 'resources' as TabType, label: 'Resources & GeoJSON', icon: FileSpreadsheet, badge: 'Export' },
  ];

  return (
    <aside className="w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col justify-between select-none">
      <div className="py-4 px-3 space-y-1">
        <div className="px-3 pb-3 mb-2 border-b border-zinc-800">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
            <span>Threat Severity Index</span>
            <span className="font-mono text-red-400 font-bold">{severityScore} / 10</span>
          </div>
          <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-red-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(severityScore / 10) * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-red-600/10 text-red-400 border border-red-500/30'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-red-400' : 'text-zinc-400'}`} />
                  <span>{tab.label}</span>
                </div>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    isActive
                      ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                      : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3 border-t border-zinc-800 bg-zinc-900/50">
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 space-y-2">
          <div className="flex items-center space-x-2 text-zinc-300 text-xs font-semibold">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span>Edge Inference Ready</span>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Embedded GPU pipeline active. Georeferencing positional error verified at &lt; 10m target.
          </p>
        </div>
      </div>
    </aside>
  );
};
