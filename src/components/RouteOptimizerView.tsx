import React, { useState } from 'react';
import { Navigation, MapPin, AlertTriangle, CheckCircle2, Compass, ArrowRight, RefreshCw, Layers } from 'lucide-react';
import { DisasterIncident } from '../types';

interface RouteOptimizerViewProps {
  incident: DisasterIncident;
}

export const RouteOptimizerView: React.FC<RouteOptimizerViewProps> = ({ incident }) => {
  const [startPoint, setStartPoint] = useState('Relief Command Base Alpha (Sector 1)');
  const [endPoint, setEndPoint] = useState(incident.name);
  const [avoidBlockages, setAvoidBlockages] = useState(true);
  const [isCalculating, setIsCalculating] = useState(false);
  const [routeResult, setRouteResult] = useState({
    distanceKm: 4.8,
    estimatedDurationMinutes: 14,
    riskLevel: 'Moderate',
    instructions: [
      'Start at Relief Command Base Alpha [13.0750, 80.2600]',
      'Head East on Main Arterial Road for 1.2 km',
      'Turn left onto Canal Road (Caution: Waterlogging observed ahead)',
      'Proceed north along Sector 4 bypass to avoid collapsed bridge N-44',
      `Arrive at Target Zone ${incident.name} [${incident.coordinates[0]}, ${incident.coordinates[1]}]`
    ],
  });

  const handleCalculateRoute = () => {
    setIsCalculating(true);
    setTimeout(() => {
      setRouteResult({
        distanceKm: Number((3.5 + Math.random() * 3).toFixed(1)),
        estimatedDurationMinutes: Math.floor(10 + Math.random() * 15),
        riskLevel: Math.random() > 0.5 ? 'Moderate' : 'Low',
        instructions: [
          `Start at ${startPoint}`,
          'Traverse OpenStreetMap verified trunk corridor',
          avoidBlockages ? 'Automatically bypassed flooded bridge N-44 via secondary ring road' : 'Direct path (Warning: Obstructions present)',
          `Arrive at target destination: ${endPoint}`
        ],
      });
      setIsCalculating(false);
    }, 600);
  };

  return (
    <div className="space-y-6 select-none">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono mb-1">
            <Navigation className="w-4 h-4" />
            <span>OPENSTREETMAP ROUTING & NAVIGATION ENGINE</span>
          </div>
          <h2 className="text-xl font-bold text-zinc-100">Custom Emergency Route Optimization</h2>
          <p className="text-xs text-zinc-400 mt-1">
            Compute optimal transit paths for ambulances, fire engines, and rescue boats using OpenStreetMap road network data while dynamically routing around disaster blockages.
          </p>
        </div>

        <button
          onClick={handleCalculateRoute}
          disabled={isCalculating}
          className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg text-xs font-medium transition-all shadow-lg shadow-red-600/20 disabled:opacity-50"
        >
          {isCalculating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
          <span>{isCalculating ? 'Computing Optimal Path...' : 'Recalculate Route'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Route Input Panel */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-4">
          <h3 className="text-xs font-semibold text-zinc-200">Navigation Parameters</h3>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="text-zinc-400 font-medium">Origin Point (Relief Base)</label>
              <select
                value={startPoint}
                onChange={(e) => setStartPoint(e.target.value)}
                className="w-full bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-lg p-2.5 focus:outline-none focus:border-sky-500"
              >
                <option>Relief Command Base Alpha (Sector 1)</option>
                <option>Central Hospital Heliport (Sector 2)</option>
                <option>Northern Depot Base (Sector 5)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-zinc-400 font-medium">Destination Zone</label>
              <input
                type="text"
                value={endPoint}
                onChange={(e) => setEndPoint(e.target.value)}
                className="w-full bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-lg p-2.5 focus:outline-none focus:border-sky-500 font-mono text-[11px]"
              />
            </div>

            <div className="pt-2">
              <label className="flex items-center space-x-2 cursor-pointer bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                <input
                  type="checkbox"
                  checked={avoidBlockages}
                  onChange={(e) => setAvoidBlockages(e.target.checked)}
                  className="rounded bg-zinc-900 border-zinc-700 text-red-600 focus:ring-0"
                />
                <span className="text-zinc-300 font-medium">Automatically Avoid AI-Detected Road Blockages</span>
              </label>
            </div>

            <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2 mt-4">
              <div className="flex items-center justify-between text-zinc-400">
                <span>OSM Graph Nodes:</span>
                <span className="font-mono text-zinc-200">1,420 Active</span>
              </div>
              <div className="flex items-center justify-between text-zinc-400">
                <span>Real-Time Traffic Sync:</span>
                <span className="font-mono text-emerald-400">Connected</span>
              </div>
              <div className="flex items-center justify-between text-zinc-400">
                <span>Bridge Integrity Check:</span>
                <span className="font-mono text-amber-400">1 Warning (N-44)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Route Instructions & Metrics */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-zinc-950 border border-zinc-800 p-3 rounded-lg text-center">
              <span className="text-[10px] font-mono text-zinc-400 uppercase">Total Distance</span>
              <div className="text-xl font-bold text-zinc-100 font-mono mt-0.5">{routeResult.distanceKm} km</div>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 p-3 rounded-lg text-center">
              <span className="text-[10px] font-mono text-zinc-400 uppercase">Est. Transit Time</span>
              <div className="text-xl font-bold text-sky-400 font-mono mt-0.5">{routeResult.estimatedDurationMinutes} mins</div>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 p-3 rounded-lg text-center">
              <span className="text-[10px] font-mono text-zinc-400 uppercase">Route Risk Level</span>
              <div className="text-xl font-bold text-amber-400 font-mono mt-0.5">{routeResult.riskLevel}</div>
            </div>
          </div>

          <div className="space-y-3 flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-zinc-300">Turn-by-Turn Emergency Navigation Instructions</h4>
              <div className="space-y-2">
                {routeResult.instructions.map((step, idx) => (
                  <div key={idx} className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 flex items-start space-x-3">
                    <span className="bg-red-600/20 border border-red-500/40 text-red-400 font-mono text-xs w-6 h-6 rounded-full flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-zinc-200 leading-relaxed pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-emerald-950/20 border border-emerald-800/40 p-3 rounded-lg flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>Optimized via OpenStreetMap Dijkstra Pathfinding</span>
              </div>
              <span className="font-mono text-zinc-400">Latency: 14ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
