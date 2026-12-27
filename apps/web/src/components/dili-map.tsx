import { useEffect } from 'react';
import * as L from 'leaflet';
import { MapContainer, Marker, Polyline, TileLayer, useMap } from 'react-leaflet';

export type LatLng = [number, number];
export type DiliMarkerKind = 'car' | 'origin' | 'destination';

export interface DiliMarkerData {
  id: string;
  position: LatLng;
  kind: DiliMarkerKind;
}

const DEFAULT_CENTER: LatLng = [4.6702, -74.0532];

const CAR_MARKER_HTML = `
  <div style="position:relative;width:76px;height:76px;display:flex;align-items:center;justify-content:center;">
    <span class="dili-marker-halo" style="position:absolute;inset:4px;border-radius:9999px;background:rgba(255,244,214,0.95);"></span>
    <span style="position:absolute;inset:4px;border-radius:9999px;background:rgba(255,244,214,0.9);"></span>
    <span style="position:relative;display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:9999px;background:#F6B800;border:4px solid #FFFFFF;box-shadow:0 8px 20px rgba(17,17,17,0.28);">
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
    </span>
  </div>
`;

const ORIGIN_MARKER_HTML = `
  <span style="display:block;width:16px;height:16px;border-radius:9999px;background:#141414;border:3px solid #FFFFFF;box-shadow:0 3px 10px rgba(17,17,17,0.3);"></span>
`;

const DESTINATION_MARKER_HTML = `
  <span style="display:block;width:22px;height:22px;border-radius:9999px;background:#FFFFFF;border:5px solid #F6B800;box-shadow:0 4px 12px rgba(17,17,17,0.25);"></span>
`;

const MARKER_ICONS: Record<DiliMarkerKind, L.DivIcon> = {
  car: L.divIcon({
    className: 'dili-marker',
    html: CAR_MARKER_HTML,
    iconSize: [76, 76],
    iconAnchor: [38, 38],
  }),
  origin: L.divIcon({
    className: 'dili-marker',
    html: ORIGIN_MARKER_HTML,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  }),
  destination: L.divIcon({
    className: 'dili-marker',
    html: DESTINATION_MARKER_HTML,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  }),
};

function FitRoute({
  route,
  paddingBottom,
}: {
  route: LatLng[];
  paddingBottom: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (route.length < 2) return;
    let frameId: number | undefined;

    const fit = () => {
      const size = map.getSize();
      if (size.x <= 160 || size.y <= 160) {
        frameId = window.requestAnimationFrame(fit);
        return;
      }
      const safePaddingBottom = Math.min(
        paddingBottom,
        Math.max(48, size.y - 160),
      );
      map.fitBounds(L.latLngBounds(route), {
        paddingTopLeft: [48, 64],
        paddingBottomRight: [48, safePaddingBottom],
      });
    };

    fit();
    return () => {
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
    };
  }, [map, route, paddingBottom]);

  return null;
}

interface DiliMapProps {
  center?: LatLng;
  zoom?: number;
  route?: LatLng[];
  markers?: DiliMarkerData[];
  fitRoute?: boolean;
  fitPaddingBottom?: number;
  className?: string;
}

export function DiliMap({
  center = DEFAULT_CENTER,
  zoom = 15,
  route,
  markers = [],
  fitRoute = false,
  fitPaddingBottom = 48,
  className = 'h-full w-full',
}: DiliMapProps) {
  return (
    <div className={`dili-map relative isolate z-0 overflow-hidden ${className}`}>
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="dili-map-tiles"
          maxZoom={19}
        />
        {route && route.length > 1 ? (
          <>
            <Polyline
              positions={route}
              pathOptions={{ color: '#FFFFFF', weight: 10, opacity: 0.92, lineCap: 'round', lineJoin: 'round' }}
            />
            <Polyline
              positions={route}
              pathOptions={{ color: '#F6B800', weight: 5.5, opacity: 1, lineCap: 'round', lineJoin: 'round' }}
            />
          </>
        ) : null}
        {markers.map((marker) => (
          <Marker
            key={marker.id}
            position={marker.position}
            icon={MARKER_ICONS[marker.kind]}
            interactive={false}
          />
        ))}
        {fitRoute && route && route.length > 1 ? (
          <FitRoute route={route} paddingBottom={fitPaddingBottom} />
        ) : null}
      </MapContainer>
    </div>
  );
}
