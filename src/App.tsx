import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar, TabType } from './components/Sidebar';
import { MapView } from './components/MapView';
import { AgentOrchestratorView } from './components/AgentOrchestratorView';
import { DisasterInspectorView } from './components/DisasterInspectorView';
import { RouteOptimizerView } from './components/RouteOptimizerView';
import { ResourcePlanView } from './components/ResourcePlanView';
import { INITIAL_INCIDENTS, INITIAL_RESOURCES, MOCK_AGENT_LOGS } from './mockData';
import { DisasterIncident, EmergencyResource, AgentLog } from './types';

export default function App() {
  const [incidents, setIncidents] = useState<DisasterIncident[]>(INITIAL_INCIDENTS);
  const [activeIncident, setActiveIncident] = useState<DisasterIncident>(INITIAL_INCIDENTS[0]);
  const [activeTab, setActiveTab] = useState<TabType>('map');
  const [resources, setResources] = useState<EmergencyResource[]>(INITIAL_RESOURCES);
  const [agentLogs, setAgentLogs] = useState<AgentLog[]>(MOCK_AGENT_LOGS);
  const [isLiveAgentActive, setIsLiveAgentActive] = useState(true);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSelectIncident = (inc: DisasterIncident) => {
    setActiveIncident(inc);
  };

  const handleTriggerSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const newLog: AgentLog = {
        id: `log-${Date.now()}`,
        agentName: 'CrisisResponse Autonomous Swarm',
        agentRole: 'Multi-Agent Re-evaluation',
        status: 'completed',
        message: `Successfully re-scanned ${activeIncident.name}. Updated OpenStreetMap accessibility graph and dispatch priorities.`,
        timestamp: new Date().toLocaleTimeString(),
      };
      setAgentLogs([newLog, ...agentLogs]);
      setIsSimulating(false);
    }, 1200);
  };

  const handleUpdateAnalysis = (newAnalysis: any) => {
    const updated = {
      ...activeIncident,
      summary: newAnalysis.summary || activeIncident.summary,
      detectedObjects: newAnalysis.detectedObjects || activeIncident.detectedObjects,
      accessibilityStatus: newAnalysis.accessibilityStatus || activeIncident.accessibilityStatus,
      recommendedAction: newAnalysis.recommendedAction || activeIncident.recommendedAction,
      severityScore: newAnalysis.priorityScore || activeIncident.severityScore,
    };
    setActiveIncident(updated);
    setIncidents(incidents.map((i) => (i.id === updated.id ? updated : i)));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      <Navbar
        incidents={incidents}
        activeIncident={activeIncident}
        onSelectIncident={handleSelectIncident}
        isLiveAgentActive={isLiveAgentActive}
        onToggleLiveAgent={() => setIsLiveAgentActive(!isLiveAgentActive)}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} severityScore={activeIncident.severityScore} />

        <main className="flex-1 p-6 overflow-y-auto bg-zinc-900/40">
          {activeTab === 'map' && (
            <div className="space-y-4 h-full flex flex-col">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-zinc-100">{activeIncident.name}</h2>
                  <p className="text-xs text-zinc-400">OpenStreetMap Interactive Command Map & Georeferenced Disasters</p>
                </div>
                <div className="flex items-center space-x-2 text-xs font-mono bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg text-zinc-300">
                  <span>Coordinates: {activeIncident.coordinates[0].toFixed(4)}, {activeIncident.coordinates[1].toFixed(4)}</span>
                </div>
              </div>
              <div className="flex-1 min-h-[550px]">
                <MapView incident={activeIncident} resources={resources} />
              </div>
            </div>
          )}

          {activeTab === 'agents' && (
            <AgentOrchestratorView
              logs={agentLogs}
              onTriggerSimulation={handleTriggerSimulation}
              isSimulating={isSimulating}
            />
          )}

          {activeTab === 'inspector' && (
            <DisasterInspectorView
              activeIncident={activeIncident}
              onUpdateAnalysis={handleUpdateAnalysis}
            />
          )}

          {activeTab === 'routing' && (
            <RouteOptimizerView incident={activeIncident} />
          )}

          {activeTab === 'resources' && (
            <ResourcePlanView
              incident={activeIncident}
              resources={resources}
              onUpdateResources={setResources}
            />
          )}
        </main>
      </div>
    </div>
  );
}
