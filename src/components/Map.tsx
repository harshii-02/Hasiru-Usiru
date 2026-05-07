import { useEffect, useState, useRef } from 'react';
import { APIProvider, Map as GoogleMap, AdvancedMarker, Pin, useMap, InfoWindow, useAdvancedMarkerRef, ControlPosition, MapControl } from '@vis.gl/react-google-maps';
import { MarkerClusterer } from '@googlemaps/markerclusterer';
import type { Marker } from '@googlemaps/markerclusterer';
import { SPECIES_LIST } from '../constants';
import { TreeData } from '../services/treeService';
import { TreePine, MapPin, Wind, Info, Navigation, Map as MapIcon } from 'lucide-react';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';

interface MapViewProps {
  trees: TreeData[];
  onSelectTree: (tree: TreeData | null) => void;
  onMapClick: (lat: number, lng: number) => void;
  selectedTree: TreeData | null;
}

const MapContent = ({ trees, onSelectTree, onMapClick, selectedTree }: MapViewProps) => {
  const map = useMap();
  const [clusterer, setClusterer] = useState<MarkerClusterer | null>(null);
  const markerRefMap = useRef<Map<string, google.maps.marker.AdvancedMarkerElement>>(new Map());

  const handleLocate = () => {
    if (!map) return;
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        map.setCenter(coords);
        map.setZoom(18);
      }, (err) => {
        console.error("Geolocation error:", err);
        alert("Unable to find location. Please check permissions.");
      });
    }
  };

  useEffect(() => {
    if (!map) return;
    if (!clusterer) {
      setClusterer(new MarkerClusterer({ map }));
    }
  }, [map]);

  // Update clusters when trees or clusterer changes
  useEffect(() => {
    if (!clusterer) return;
    clusterer.clearMarkers();
    const markers: Marker[] = [];
    markerRefMap.current.forEach((marker) => {
      markers.push(marker as any);
    });
    clusterer.addMarkers(markers);
  }, [trees, clusterer]);

  return (
    <GoogleMap
      defaultCenter={{ lat: 12.9716, lng: 77.5946 }} // Bengaluru
      defaultZoom={12}
      mapId="DEMO_MAP_ID" // Use a generic demo ID if the specific one fails
      onClick={(e) => {
        if (e.detail.latLng) {
          onMapClick(e.detail.latLng.lat, e.detail.latLng.lng);
        }
      }}
      className="w-full h-full"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100vw', height: '100vh' }}
    >
      <MapControl position={ControlPosition.RIGHT_BOTTOM}>
        <button 
          onClick={handleLocate}
          className="m-4 p-4 bg-white hover:bg-slate-50 text-emerald-600 rounded-full shadow-2xl border border-emerald-100 transition-all flex items-center justify-center active:scale-95 pointer-events-auto"
          title="Find My Location"
        >
          <Navigation size={24} fill="currentColor" />
        </button>
      </MapControl>
      {trees.map((tree) => (
        <TreeMarker 
          key={tree.id} 
          tree={tree} 
          onClick={() => onSelectTree(tree)} 
          isSelected={selectedTree?.id === tree.id}
          registerMarker={(id, marker) => {
            if (marker) markerRefMap.current.set(id, marker);
            else markerRefMap.current.delete(id);
          }}
        />
      ))}
    </GoogleMap>
  );
};

const TreeMarker = ({ 
  tree, 
  onClick, 
  isSelected,
  registerMarker 
}: { 
  key?: string;
  tree: TreeData; 
  onClick: () => void; 
  isSelected: boolean;
  registerMarker: (id: string, marker: any) => void;
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const species = SPECIES_LIST.find(s => s.id === tree.speciesId);

  useEffect(() => {
    if (marker && tree.id) {
      registerMarker(tree.id, marker);
    }
    return () => {
      if (tree.id) registerMarker(tree.id, null);
    };
  }, [marker, tree.id]);

  return (
    <AdvancedMarker
      ref={markerRef}
      position={tree.location}
      onClick={onClick}
      title={tree.type === 'pit' ? 'Empty Pit' : species?.nameEn}
    >
      <Pin
        background={tree.type === 'pit' ? '#ef4444' : '#22c55e'}
        glyphColor="#fff"
        borderColor={isSelected ? '#000' : 'transparent'}
        scale={isSelected ? 1.4 : 1.0}
      >
        {tree.type === 'pit' ? <MapPin size={16} /> : <TreePine size={16} />}
      </Pin>
    </AdvancedMarker>
  );
};

export const MapContainer = (props: MapViewProps) => {
  const isPlaceholder = API_KEY === 'MY_MAPS_KEY' || API_KEY === '';

  if (isPlaceholder) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-12 text-center">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-6 mx-auto">
          <MapIcon size={32} />
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Maps Key Missing</h2>
        <p className="max-w-xs text-slate-500 text-sm mb-8">
          The urban auditor needs a Google Maps Platform key to show tree locations.
        </p>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 text-left space-y-3">
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">1</div>
            <p className="text-xs text-slate-600">Go to **Settings** (top right gear icon)</p>
          </div>
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">2</div>
            <p className="text-xs text-slate-600">Open **Secrets** and add `GOOGLE_MAPS_PLATFORM_KEY`</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-screen">
      <APIProvider 
        apiKey={API_KEY} 
        version="weekly" 
        onLoad={() => console.log('Google Maps loaded successfully')}
        onError={(err) => console.error('Google Maps failed to load:', err)}
      >
        <MapContent {...props} />
      </APIProvider>
    </div>
  );
};
