import React from 'react';

interface MapPlaceholderProps {
  pickup: string;
  dropoff: string;
}

const MapIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M12 1.5a.75.75 0 01.75.75v1.586l3.243-1.297a.75.75 0 01.97.97l-1.297 3.243H18a.75.75 0 01.75.75v5.5a.75.75 0 01-.75.75h-2.186l1.297 3.243a.75.75 0 01-.97.97L12.75 16.15V18a.75.75 0 01-1.5 0v-1.85l-3.243 1.297a.75.75 0 01-.97-.97l1.297-3.243H6a.75.75 0 01-.75-.75V8a.75.75 0 01.75-.75h2.186L6.939 4.007a.75.75 0 01.97-.97L11.25 4.32V2.25a.75.75 0 01.75-.75zM10 8a2 2 0 100 4 2 2 0 000-4z" clipRule="evenodd" />
      <path d="M4 5a1 1 0 00-1 1v8a1 1 0 001 1h.5a1 1 0 001-1V6a1 1 0 00-1-1H4z" />
    </svg>
);


export const MapPlaceholder: React.FC<MapPlaceholderProps> = ({ pickup, dropoff }) => {
  const canShowMap = pickup && dropoff;

  const getDirectionsUrl = () => {
    if (!canShowMap) return '#';
    const origin = encodeURIComponent(pickup);
    const destination = encodeURIComponent(dropoff);
    // This URL structure opens Google Maps directions in a new tab and does not require an API key.
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg w-full">
      <h3 className="text-lg font-bold text-slate-700 mb-4">Route Preview</h3>
      {canShowMap ? (
        <a
          href={getDirectionsUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300"
        >
          <MapIcon />
          View Route on Google Maps
        </a>
      ) : (
        <div className="text-center text-slate-500 p-4 border-2 border-dashed border-slate-300 rounded-lg">
          <p>Enter pickup and drop-off locations to preview the route.</p>
        </div>
      )}
    </div>
  );
};
