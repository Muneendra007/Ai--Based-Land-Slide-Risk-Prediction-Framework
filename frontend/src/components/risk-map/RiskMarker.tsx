import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { RISK_COLORS, type RiskMapLocation } from '../../data/riskMapData';
import type { RiskLevel } from '../../data/types';

interface RiskMarkerProps {
  layerGroup: L.LayerGroup;
  location: RiskMapLocation;
  isSelected: boolean;
  onSelect: (location: RiskMapLocation) => void;
}

function createMarkerIcon(riskLevel: RiskLevel, isSelected: boolean): L.DivIcon {
  const colorConfig = RISK_COLORS[riskLevel];
  const size = isSelected ? 22 : 16;
  const border = isSelected ? '3px solid #0f172a' : '2px solid #ffffff';

  return L.divIcon({
    className: 'risk-map-custom-marker',
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background-color: ${colorConfig.hex};
        border: ${border};
        border-radius: 50%;
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.35);
        cursor: pointer;
        transition: transform 0.15s ease;
      "></div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

export const RiskMarker: React.FC<RiskMarkerProps> = ({
  layerGroup,
  location,
  isSelected,
  onSelect,
}) => {
  const markerRef = useRef<L.Marker | null>(null);
  const onSelectRef = useRef(onSelect);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  // Create and mount marker once per location/layerGroup
  useEffect(() => {
    const colorConfig = RISK_COLORS[location.riskLevel];
    const marker = L.marker([location.lat, location.lng], {
      icon: createMarkerIcon(location.riskLevel, isSelected),
    });

    const popupHtml = `
      <div style="font-family: inherit; font-size: 12px; line-height: 1.45; min-width: 190px;">
        <div style="font-weight: 700; font-size: 13px; color: #0f172a;">
          ${location.name}
        </div>
        <div style="color: #64748b; font-size: 11px; margin-bottom: 8px;">
          ${location.district}, ${location.state}
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
          <span style="color: #475569;">Coordinates:</span>
          <span style="font-family: monospace; color: #0f172a;">${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}</span>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span style="color: #475569;">Risk Category:</span>
          <span style="font-weight: 600; font-size: 11px; color: ${colorConfig.hex};">
            ${location.riskLevel} (${location.riskScore}/100)
          </span>
        </div>
        <div style="padding-top: 6px; border-top: 1px solid #e2e8f0; font-size: 10px; color: #94a3b8; font-style: italic;">
          Illustrative demonstration record
        </div>
      </div>
    `;

    marker.bindPopup(popupHtml);

    marker.on('click', (e) => {
      L.DomEvent.stopPropagation(e);
      onSelectRef.current(location);
    });

    marker.addTo(layerGroup);
    markerRef.current = marker;

    return () => {
      layerGroup.removeLayer(marker);
      markerRef.current = null;
    };
  }, [layerGroup, location]);

  // Update icon style without recreating marker when selection changes
  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;

    marker.setIcon(createMarkerIcon(location.riskLevel, isSelected));
    if (isSelected && !marker.isPopupOpen()) {
      marker.openPopup();
    }
  }, [isSelected, location.riskLevel]);

  return null;
};
