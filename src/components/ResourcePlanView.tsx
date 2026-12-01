import React, { useState } from 'react';
import { FileSpreadsheet, Download, Truck, ShieldAlert, CheckCircle2, RefreshCw } from 'lucide-react';
import { DisasterIncident, EmergencyResource } from '../types';

interface ResourcePlanViewProps {
  incident: DisasterIncident;
  resources: EmergencyResource[];
  onUpdateResources: (resources: EmergencyResource[]) => void;
}

export const ResourcePlanView: React.FC<ResourcePlanViewProps> = ({
  incident,
  resources,
  onUpdateResources,
}) => {
  const [exportFormat, setExportFormat] = useState<'geojson' | 'csv'>('geojson');
  const [successMsg, setSuccessMsg] = useState('');

  const handleToggleDeploy = (resId: string) => {
    const updated = resources.map((r) => {
      if (r.id === resId) {
        const nextStatus = r.status === 'Available' ? 'Deployed' : 'Available';
        return { ...r, status: nextStatus as any };
      }
      return r;
    });
    onUpdateResources(updated);
  };

  const handleExportData = () => {
    let dataStr = '';
    let filename = '';
    let mimeType = '';

    if (exportFormat === 'geojson') {
      const geojson = {
        type: 'FeatureCollection',
        features: [
          {
            type: 'Feature',
            geometry: {
              type: 'Point',
              coordinates: [incident.coordinates[1], incident.coordinates[0]],
            },
            properties: {
              id: incident.id,
              name: incident.name,
              disasterType: incident.disasterType,
              severityScore: incident.severityScore,
              timestamp: incident.timestamp,
              accessibilityStatus: incident.accessibilityStatus,
            },
          },
          ...incident.detectedObjects.map((obj) => {
            const coords = obj.coordinates || incident.coordinates;
            return {
              type: 'Feature',
              geometry: {
                type: 'Point',
                coordinates: [coords[1], coords[0]],
              },
              properties: {
                id: obj.id,
                class: obj.class,
                damageLevel: obj.damageLevel,
                confidence: obj.confidence,
                verificationStatus: obj.verificationStatus || 'Unverified',
              },
            };
          }),
        ],
      };
      dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(geojson, null, 2));
      filename = `CrisisLens_${incident.id}_report.geojson`;
      mimeType = 'application/json';
    } else {
      let csvContent = 'ID,Class,DamageLevel,Confidence,Latitude,Longitude,VerificationStatus\n';
      incident.detectedObjects.forEach((obj) => {
        const coords = obj.coordinates || incident.coordinates;
        csvContent += `${obj.id},"${obj.class}",${obj.damageLevel},${obj.confidence},${coords[0]},${coords[1]},"${obj.verificationStatus || 'Unverified'}"\n`;
      });
      dataStr = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent);
      filename = `CrisisLens_${incident.id}_report.csv`;
      mimeType = 'text/csv';
    }

    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', filename);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setSuccessMsg(`Successfully exported ${filename}`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-6 select-none">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono mb-1">
            <FileSpreadsheet className="w-4 h-4" />
            <span>EMERGENCY RESOURCE PLANNING & DATA EXPORT</span>
          </div>
          <h2 className="text-xl font-bold text-zinc-100">Resource Deployment & Georeferenced Records</h2>
          <p className="text-xs text-zinc-400 mt-1">
            Coordinate emergency responders, track unit deployment status, and export georeferenced detection records in GeoJSON or CSV formats.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={exportFormat}
            onChange={(e) => setExportFormat(e.target.value as any)}
            className="bg-zinc-950 text-xs text-zinc-200 border border-zinc-800 rounded-lg px-3 py-2.5 focus:outline-none focus:border-sky-500"
          >
            <option value="geojson">GeoJSON (GIS Compliant)</option>
            <option value="csv">CSV (Spreadsheet Format)</option>
          </select>

          <button
            onClick={handleExportData}
            className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg text-xs font-medium transition-all shadow-lg shadow-red-600/20"
          >
            <Download className="w-4 h-4" />
            <span>Export Incident Data</span>
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="bg-emerald-950/30 border border-emerald-800/50 p-3 rounded-lg flex items-center space-x-2 text-xs text-emerald-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Emergency Resources Table */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-xs font-semibold text-zinc-200">Emergency Response Fleet & Units</h3>
            <span className="text-[10px] font-mono text-zinc-400">Total Units: {resources.length}</span>
          </div>

          <div className="space-y-2">
            {resources.map((res) => {
              const isAvailable = res.status === 'Available';
              return (
                <div key={res.id} className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-sky-600/20 text-sky-400 p-2 rounded-lg border border-sky-500/30">
                      <Truck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-zinc-200">{res.name}</h4>
                      <div className="text-[10px] text-zinc-400">
                        Type: {res.type} | Sector: {res.assignedSector}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                        isAvailable
                          ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50'
                          : 'bg-red-950/40 text-red-400 border-red-800/50'
                      }`}
                    >
                      {res.status}
                    </span>
                    <button
                      onClick={() => handleToggleDeploy(res.id)}
                      className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                        isAvailable
                          ? 'bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/40'
                          : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700'
                      }`}
                    >
                      {isAvailable ? 'Dispatch Unit' : 'Recall Unit'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Priority & Triage Summary */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-4">
          <div className="border-b border-zinc-800 pb-3">
            <h3 className="text-xs font-semibold text-zinc-200">Incident Triage Summary</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
              <span className="text-zinc-400 font-medium">Active Sector</span>
              <div className="font-semibold text-zinc-200">{incident.name}</div>
            </div>

            <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
              <span className="text-zinc-400 font-medium">Disaster Classification</span>
              <div className="font-semibold text-red-400">{incident.disasterType} (Severity: {incident.severityScore}/10)</div>
            </div>

            <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
              <span className="text-zinc-400 font-medium">Georeferencing Accuracy Standard</span>
              <div className="font-semibold text-emerald-400">Mean Positional Error &lt; 10m Verified</div>
            </div>

            <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-1">
              <span className="text-zinc-400 font-medium">Recommended Response Action</span>
              <p className="text-zinc-300 leading-relaxed">{incident.recommendedAction}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
