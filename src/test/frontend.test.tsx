import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('CrisisLens AI Frontend Dashboard', () => {
  it('renders dashboard header and active incident selector', () => {
    render(<App />);
    expect(screen.getByText('CrisisLens AI')).toBeInTheDocument();
    expect(screen.getByText('Active Incident:')).toBeInTheDocument();
  });

  it('renders navigation sidebar tabs', () => {
    render(<App />);
    expect(screen.getByText('Command Map & OSM')).toBeInTheDocument();
    expect(screen.getByText('Agentic AI Pipeline')).toBeInTheDocument();
    expect(screen.getByText('UAV / Satellite Lab')).toBeInTheDocument();
    expect(screen.getByText('Route Optimization')).toBeInTheDocument();
    expect(screen.getByText('Resources & GeoJSON')).toBeInTheDocument();
  });
});
