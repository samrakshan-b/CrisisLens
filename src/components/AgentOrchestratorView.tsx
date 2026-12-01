import React, { useState } from 'react';
import { Cpu, CheckCircle2, Play, RefreshCw, AlertTriangle, ArrowRight, ShieldCheck, Radio } from 'lucide-react';
import { AgentLog } from '../types';

interface AgentOrchestratorViewProps {
  logs: AgentLog[];
  onTriggerSimulation: () => void;
  isSimulating: boolean;
}

export const AgentOrchestratorView: React.FC<AgentOrchestratorViewProps> = ({
  logs,
  onTriggerSimulation,
  isSimulating,
}) => {
  const [selectedAgentId, setSelectedAgentId] = useState<string>(logs[0]?.id || '');

  const agentsList = [
    {
      id: 'agent-1',
      name: 'Sentinel-OSINT & Remote Sensing Agent',
      role: 'Multisource Data Ingestion',
      description: 'Ingests multi-temporal satellite SAR/optical imagery, UAV drone feeds, weather telemetry, and elevation models.',
      status: 'active',
      accuracy: '99.4%'
    },
    {
      id: 'agent-2',
      name: 'VisionNet AI Damage Assessor',
      role: 'Object Detection & Damage Classification',
      description: 'Employs computer vision to detect buildings, vehicles, roads, and bridges; classifies structural damage into 5 levels.',
      status: 'active',
      accuracy: '96.8%'
    },
    {
      id: 'agent-3',
      name: 'GeoLocate GNSS & Intrinsic Engine',
      role: 'Real-World Georeferencing',
      description: 'Calculates ground coordinates using UAV GNSS position, camera orientation, and camera intrinsic focal parameters.',
      status: 'active',
      accuracy: '< 3.8m error'
    },
    {
      id: 'agent-4',
      name: 'SpatialReasoning & Access Router',
      role: 'OpenStreetMap Graph Pathfinding',
      description: 'Analyzes road network topology, bridge collapses, flood inundation depth, and computes viable alternative routes.',
      status: 'active',
      accuracy: '98.2%'
    },
    {
      id: 'agent-5',
      name: 'CrisisResponse Orchestrator',
      role: 'Resource Allocation & Triage Planner',
      description: 'Prioritizes high-risk sectors and generates explainable recommendations for emergency team dispatch and supplies.',
      status: 'active',
      accuracy: '97.5%'
    },
  ];

  return (
    <div className="space-y-6 select-none">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-red-400 text-xs font-mono mb-1">
            <Cpu className="w-4 h-4" />
            <span>AGENTIC AI MULTI-MODEL ORCHESTRATION</span>
          </div>
          <h2 className="text-xl font-bold text-zinc-100">Collaborative Disaster Response Swarm</h2>
          <p className="text-xs text-zinc-400 mt-1">
            Five specialised AI agents working in concert to ingest imagery, assess damage, georeference objects, analyze road access, and dispatch resources.
          </p>
        </div>

        <button
          onClick={onTriggerSimulation}
          disabled={isSimulating}
          className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg text-xs font-medium transition-all shadow-lg shadow-red-600/20 disabled:opacity-50"
        >
          {isSimulating ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Play className="w-4 h-4 fill-white" />
          )}
          <span>{isSimulating ? 'Running Swarm Simulation...' : 'Run Full Agent Cycle'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agents Grid */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Specialised AI Agents</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {agentsList.map((agent) => {
              const isSelected = selectedAgentId === agent.id;
              return (
                <div
                  key={agent.id}
                  onClick={() => setSelectedAgentId(agent.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer bg-zinc-900/80 ${
                    isSelected
                      ? 'border-red-500/50 bg-zinc-900 shadow-lg shadow-red-500/5'
                      : 'border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded border border-zinc-700">
                      {agent.role}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>{agent.accuracy}</span>
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-zinc-100 mb-1">{agent.name}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">{agent.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Execution Logs */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800">
            <div className="flex items-center space-x-2">
              <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
              <h3 className="text-xs font-semibold text-zinc-200">Swarm Telemetry Stream</h3>
            </div>
            <span className="text-[10px] font-mono text-zinc-400">Live Feed</span>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[420px] pr-1">
            {logs.map((log) => (
              <div key={log.id} className="bg-zinc-950 border border-zinc-800 p-3 rounded-lg space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-sky-400 font-semibold">{log.agentName}</span>
                  <span className="text-[10px] font-mono text-zinc-400">{log.timestamp}</span>
                </div>
                <p className="text-xs text-zinc-300">{log.message}</p>
                <div className="flex items-center space-x-1.5 pt-1 text-[10px] text-emerald-400">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Status: {log.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
