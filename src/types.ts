export type DisasterType = 'Flood' | 'Earthquake' | 'Cyclone' | 'Wildfire' | 'Landslide';

export type DamageLevel = 'Undamaged' | 'Minor' | 'Moderate' | 'Severe' | 'Destroyed' | 'Blocked';

export interface DetectedObject {
  id: string;
  class: string;
  damageLevel: DamageLevel;
  confidence: number;
  bbox: [number, number, number, number]; // [ymin, xmin, ymax, xmax]
  coordinates?: [number, number]; // [lat, lon] - only when supported by geospatial evidence
  errorMeters?: number;
  coordinateSource?: string;
  verificationStatus?: string;
}

export interface DisasterIncident {
  id: string;
  name: string;
  location: string;
  coordinates: [number, number];
  disasterType: DisasterType;
  timestamp: string;
  severityScore: number; // 1-10
  imageUrl?: string;
  summary: string;
  damageEvidence?: string;
  accessibilityStatus: string;
  recommendedAction: string;
  uncertaintyNotes?: string;
  detectedObjects: DetectedObject[];
}

export interface AgentLog {
  id: string;
  agentName: string;
  agentRole: string;
  status: 'idle' | 'running' | 'completed' | 'alert';
  message: string;
  timestamp: string;
  details?: any;
}

export interface EmergencyResource {
  id: string;
  name: string;
  type: 'Ambulance' | 'Rescue Boat' | 'Fire Engine' | 'Medical Team' | 'Helicopter' | 'Supply Truck';
  status: 'Available' | 'Deployed' | 'En Route' | 'Maintenance';
  location: [number, number];
  assignedSector?: string;
}

export interface NavigationRoute {
  distanceKm: number;
  estimatedDurationMinutes: number;
  waypoints: [number, number][];
  instructions: string[];
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
}
