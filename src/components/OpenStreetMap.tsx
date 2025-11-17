
import React from 'react';

interface OpenStreetMapProps {
  latitude?: number;
  longitude?: number;
  zoom?: number;
  height?: string;
  width?: string;
  showMarker?: boolean;
  className?: string;
}

const OpenStreetMap: React.FC<OpenStreetMapProps> = ({
  latitude = 36.8065, // Default to Tunisia center
  longitude = 10.1815,
  zoom = 13,
  height = "350px",
  width = "100%",
  showMarker = true,
  className = "",
}) => {
  // Default to Tunisia if no coordinates provided
  const lat = latitude || 36.8065;
  const lng = longitude || 10.1815;
  
  // Calculate the bounding box for the map (approximate)
  const delta = 0.01 * Math.pow(2, (18 - zoom) / 2);
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  
  // Build OSM URL with proper encoding
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik${showMarker ? `&marker=${lat}%2C${lng}` : ''}`;

  return (
    <div className={`w-full ${className}`}>
      <iframe 
        width={width}
        height={height}
        frameBorder="0"
        scrolling="no"
        marginHeight={0}
        marginWidth={0}
        src={mapUrl}
        title="OpenStreetMap"
        className="border border-gray-300 rounded-lg"
        style={{ width, height }}
      />
      <div className="text-xs text-gray-500 mt-1 text-right">
        <a 
          href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=${zoom}/${lat}/${lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          View Larger Map
        </a>
      </div>
    </div>
  );
};

export default OpenStreetMap;
