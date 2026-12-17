import { useEffect, useMemo } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-velocity';
import { createDeterministicWindData } from './mockVelocityData';

interface VelocityWindLayerProps {
  seed?: number;
}

export function VelocityWindLayer({ seed = 1 }: VelocityWindLayerProps) {
  const map = useMap();
  const data = useMemo(() => createDeterministicWindData(seed), [seed]);
  
  useEffect(() => {
    //@ts-expect-error
    const velocityLayer = L.velocityLayer({
      displayValues: true,
      displayOptions: {
        velocityType: 'Wind',
        position: 'bottomleft',
        emptyString: 'No wind data',
        showCardinal: true,
      },
      data,
      maxVelocity: 15,
      velocityScale: 0.01,
      particleAge: 60,
      lineWidth: 2,
      particleMultiplier: 1 / 1200,
    });

    velocityLayer.addTo(map);

    return () => {
      map.removeLayer(velocityLayer);
    };
  }, [map, data]);

  return null;
}