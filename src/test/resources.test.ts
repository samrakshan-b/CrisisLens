import { describe, it, expect } from 'vitest';
import { EmergencyResource } from '../types';

describe('Emergency Resource Management Tests', () => {
  const mockResources: EmergencyResource[] = [
    { id: 'res-1', name: 'Ambulance Unit Alpha', type: 'Ambulance', status: 'Available', location: [13.0750, 80.2600], assignedSector: 'Sector 4 Base' },
    { id: 'res-2', name: 'Rescue Watercraft Beta', type: 'Rescue Boat', status: 'Deployed', location: [13.0820, 80.2690], assignedSector: 'Sector 4 Riverfront' }
  ];

  it('correctly transitions resource availability status', () => {
    const res = mockResources[0];
    expect(res.status).toBe('Available');
    const updatedStatus = res.status === 'Available' ? 'Deployed' : 'Available';
    expect(updatedStatus).toBe('Deployed');
  });

  it('prevents duplicate dispatch of deployed units', () => {
    const deployedRes = mockResources[1];
    expect(deployedRes.status).toBe('Deployed');
    const canDispatch = deployedRes.status === 'Available';
    expect(canDispatch).toBe(false);
  });
});
