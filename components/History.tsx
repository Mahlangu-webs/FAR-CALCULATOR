import React from 'react';
import { TripHistoryItem } from '../types';

interface HistoryProps {
  items: TripHistoryItem[];
  onRecalculate: (item: TripHistoryItem) => void;
  onClear: () => void;
  currency: string;
}

const HistoryIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.415L11 9.586V6z" clipRule="evenodd" />
    </svg>
);

export const History: React.FC<HistoryProps> = ({ items, onRecalculate, onClear, currency }) => {
  if (items.length === 0) {
    return null; // Don't render the component if there is no history
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg w-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-slate-700 flex items-center">
          <HistoryIcon />
          <span className="ml-2">Recent Trips</span>
        </h3>
        <button
          onClick={onClear}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
        >
          Clear All
        </button>
      </div>
      <ul className="space-y-3 max-h-60 overflow-y-auto pr-2">
        {items.map((item) => (
          <li key={item.id} className="p-3 bg-slate-50 rounded-lg flex justify-between items-center">
            <div>
              <p className="font-semibold text-slate-800 truncate" title={`${item.pickup} to ${item.dropoff}`}>
                <span className="font-normal text-slate-500">From:</span> {item.pickup}
              </p>
              <p className="font-semibold text-slate-800 truncate" title={`${item.pickup} to ${item.dropoff}`}>
                <span className="font-normal text-slate-500">To:</span> {item.dropoff}
              </p>
              <p className="text-sm text-slate-600 mt-1">
                {currency} {item.price.toFixed(2)} ({item.distance.toFixed(1)} km / {item.travelTime})
              </p>
            </div>
            <button
              onClick={() => onRecalculate(item)}
              className="ml-4 flex-shrink-0 text-sm bg-blue-100 text-blue-700 font-bold py-1 px-3 rounded-full hover:bg-blue-200 transition-colors"
            >
              Retry
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};