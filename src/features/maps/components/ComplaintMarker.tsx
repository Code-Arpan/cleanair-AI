import { AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { Complaint } from '@/src/types/complaint';
import React from 'react';

interface ComplaintMarkerProps {
  key?: React.Key;
  complaint: Complaint;
  isActive: boolean;
  onClick: () => void;
}

export function ComplaintMarker({ complaint, isActive, onClick }: ComplaintMarkerProps) {
  // Determine pin color based on priority
  const getPinColor = () => {
    switch (complaint.priority) {
      case 'Critical': return '#e11d48'; // Rose 600
      case 'High': return '#f97316'; // Orange 500
      case 'Medium': return '#eab308'; // Yellow 500
      case 'Low': return '#10b981'; // Emerald 500
      default: return '#94a3b8'; // Slate 400
    }
  };

  return (
    <AdvancedMarker 
      position={{ lat: complaint.location.latitude, lng: complaint.location.longitude }}
      onClick={onClick}
      zIndex={isActive ? 100 : 1}
    >
      <Pin 
        background={getPinColor()} 
        borderColor="white" 
        glyphColor="white" 
        scale={isActive ? 1.2 : 1.0}
      />
    </AdvancedMarker>
  );
}
