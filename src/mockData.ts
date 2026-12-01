import { DisasterIncident, EmergencyResource } from './types';

export const INITIAL_INCIDENTS: DisasterIncident[] = [
  {
    id: 'inc-1',
    name: 'Sector 4 River Overflow & Urban Flood',
    location: 'Chennai Urban Corridor, Sector 4',
    coordinates: [13.0827, 80.2707],
    disasterType: 'Flood',
    timestamp: '2026-11-30T14:30:00Z',
    severityScore: 8.8,
    imageUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=80',
    summary: 'Heavy monsoon cloudburst resulted in 240mm rainfall in 6 hours, causing Adyar river breach. Widespread inundation of low-lying residential sectors and arterial bridge approaches.',
    accessibilityStatus: 'Primary arterial bridge N-44 impassable due to 1.8m standing water. Secondary bypass operational for high-clearance vehicles only.',
    recommendedAction: 'Deploy Rescue Boat Alpha to Sector 4 residential blocks. Dispatch medical unit to temporary triage center at St. Mary Ground.',
    detectedObjects: [
      { id: 'obj-101', class: 'Residential Building', damageLevel: 'Severe', confidence: 0.95, bbox: [100, 120, 220, 290], coordinates: [13.0835, 80.2715], errorMeters: 3.2 },
      { id: 'obj-102', class: 'Bridge Approach', damageLevel: 'Blocked', confidence: 0.92, bbox: [280, 310, 360, 480], coordinates: [13.0850, 80.2740], errorMeters: 4.1 },
      { id: 'obj-103', class: 'Stranded Bus', damageLevel: 'Moderate', confidence: 0.89, bbox: [190, 60, 270, 150], coordinates: [13.0815, 80.2690], errorMeters: 2.9 },
      { id: 'obj-104', class: 'Submerged Highway Section', damageLevel: 'Blocked', confidence: 0.97, bbox: [380, 100, 450, 500], coordinates: [13.0805, 80.2680], errorMeters: 1.8 }
    ]
  },
  {
    id: 'inc-2',
    name: 'Uttarkashi Mountain Slope Landslide',
    location: 'Himalayan Highway Corridor KM-42',
    coordinates: [30.7268, 78.4354],
    disasterType: 'Landslide',
    timestamp: '2026-11-30T11:15:00Z',
    severityScore: 9.2,
    imageUrl: 'https://images.unsplash.com/photo-1584282598652-d62f2e604f86?auto=format&fit=crop&w=1200&q=80',
    summary: 'Continuous seismic tremors followed by cloudburst triggered massive debris avalanche blocking National Highway 108. 3 vehicles trapped beneath rockfall.',
    accessibilityStatus: 'Highway completely severed. UAV recon confirms unstable cliff face preventing immediate heavy machinery deployment.',
    recommendedAction: 'Dispatch Geological Survey UAV drone team for thermal/lidar crack detection. Clear upper ridge before bulldozer deployment.',
    detectedObjects: [
      { id: 'obj-201', class: 'Debris Avalanche', damageLevel: 'Blocked', confidence: 0.98, bbox: [80, 100, 300, 450], coordinates: [30.7275, 78.4360], errorMeters: 5.4 },
      { id: 'obj-202', class: 'Trapped Vehicle', damageLevel: 'Destroyed', confidence: 0.91, bbox: [220, 200, 290, 280], coordinates: [30.7265, 78.4350], errorMeters: 3.1 },
      { id: 'obj-203', class: 'Power Pylon', damageLevel: 'Severe', confidence: 0.94, bbox: [50, 400, 180, 480], coordinates: [30.7280, 78.4380], errorMeters: 6.2 }
    ]
  },
  {
    id: 'inc-3',
    name: 'Mumbai Coastal Storm Surge',
    location: 'Worli Seaface & Coastal Enclave',
    coordinates: [19.0144, 72.8149],
    disasterType: 'Cyclone',
    timestamp: '2026-11-30T09:00:00Z',
    severityScore: 8.1,
    imageUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80',
    summary: 'Severe cyclonic storm gales reaching 115 km/h coincided with high astronomical tide, breaching seawalls and flooding ground-floor commercial complexes.',
    accessibilityStatus: 'Seaface promenade closed. Debris and fallen palms obstructing coastal arterial road.',
    recommendedAction: 'Deploy municipal clearing squads with chainsaws and excavators. Establish evacuation checkpoint at Worli Village Hall.',
    detectedObjects: [
      { id: 'obj-301', class: 'Fallen Tree & Debris', damageLevel: 'Blocked', confidence: 0.96, bbox: [150, 180, 280, 350], coordinates: [19.0150, 72.8155], errorMeters: 2.1 },
      { id: 'obj-302', class: 'Commercial Shopfront', damageLevel: 'Moderate', confidence: 0.87, bbox: [200, 400, 320, 520], coordinates: [19.0138, 72.8142], errorMeters: 3.5 }
    ]
  }
];

export const INITIAL_RESOURCES: EmergencyResource[] = [
  { id: 'res-1', name: 'Ambulance Unit Alpha', type: 'Ambulance', status: 'Available', location: [13.0750, 80.2600], assignedSector: 'Sector 4 Base' },
  { id: 'res-2', name: 'Rescue Watercraft Beta', type: 'Rescue Boat', status: 'Deployed', location: [13.0820, 80.2690], assignedSector: 'Sector 4 Riverfront' },
  { id: 'res-3', name: 'Heavy Fire & Rescue Engine 3', type: 'Fire Engine', status: 'Available', location: [13.0900, 80.2800], assignedSector: 'Central Station' },
  { id: 'res-4', name: 'Emergency Medical Team 1', type: 'Medical Team', status: 'En Route', location: [13.0810, 80.2650], assignedSector: 'St. Mary Triage' },
  { id: 'res-5', name: 'Reconnaissance UAV Drone 2', type: 'Helicopter', status: 'Deployed', location: [13.0840, 80.2720], assignedSector: 'Sector 4 Aerial Scan' },
  { id: 'res-6', name: 'Relief Supply Truck Delta', type: 'Supply Truck', status: 'Available', location: [13.0700, 80.2500], assignedSector: 'Depot North' }
];

export const MOCK_AGENT_LOGS = [
  {
    id: 'log-1',
    agentName: 'Sentinel-OSINT & Remote Sensing Agent',
    agentRole: 'Multisource Data Ingestion',
    status: 'completed' as const,
    message: 'Acquired multispectral optical & SAR frames from Cartosat-3 and UAV drone feed at 0.5m GSD.',
    timestamp: '14:28:10 UTC'
  },
  {
    id: 'log-2',
    agentName: 'VisionNet AI Damage Assessor',
    agentRole: 'Object Detection & Damage Classification',
    status: 'completed' as const,
    message: 'Detected 4 critical objects. Classified structural damage to Building #101 as Severe (Confidence 95%).',
    timestamp: '14:28:45 UTC'
  },
  {
    id: 'log-3',
    agentName: 'GeoLocate GNSS & Intrinsic Engine',
    agentRole: 'Real-World Georeferencing',
    status: 'completed' as const,
    message: 'Computed ground coordinates using camera pitch/yaw metadata. Achieved mean positional error of 3.2 meters (<10m target).',
    timestamp: '14:29:12 UTC'
  },
  {
    id: 'log-4',
    agentName: 'SpatialReasoning & Access Router',
    agentRole: 'OpenStreetMap Graph Pathfinding',
    status: 'completed' as const,
    message: 'Evaluated OpenStreetMap road network. Identified N-44 bridge approach blockage. Generated alternative bypass.',
    timestamp: '14:29:40 UTC'
  },
  {
    id: 'log-5',
    agentName: 'CrisisResponse Orchestrator',
    agentRole: 'Resource Allocation & Triage',
    status: 'running' as const,
    message: 'Calculated priority score 8.8/10. Recommending immediate dispatch of Rescue Boat Alpha and Medical Unit 1.',
    timestamp: '14:30:00 UTC'
  }
];
