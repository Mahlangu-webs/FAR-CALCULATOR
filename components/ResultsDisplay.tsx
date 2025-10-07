import React from 'react';
import { RouteDetails } from '../types';

interface ResultsDisplayProps {
  routeDetails: RouteDetails | null;
  price: number | null;
  currency: string;
  isLoading: boolean;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ routeDetails, price, currency, isLoading }) => {
  
  if (isLoading) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg w-full animate-pulse">
            <div className="h-8 bg-slate-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-slate-200 rounded w-1/2 mb-6"></div>
            <div className="h-16 bg-slate-200 rounded w-full"></div>
        </div>
    );
  }

  if (!routeDetails || price === null) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full text-center">
        <h3 className="text-lg font-bold text-slate-700 mb-2">Your Fare Estimate</h3>
        <p className="text-slate-500">Enter your locations and click "Calculate Fare" to see your trip details.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg w-full transition-all duration-500 ease-in-out">
      <h3 className="text-lg font-bold text-slate-700 mb-2">Fare Estimate</h3>
      <div className="text-center bg-blue-50 border-2 border-blue-200 rounded-lg py-4 my-4">
        <p className="text-4xl md:text-5xl font-extrabold text-blue-600">
          {currency} {price.toFixed(2)}
        </p>
      </div>
      <div className="mt-6 space-y-4">
        <div className="flex justify-between items-baseline">
          <span className="font-medium text-slate-600">Distance:</span>
          <span className="font-bold text-lg text-slate-800">{routeDetails.distance.toFixed(1)} km</span>
        </div>
        <div className="flex justify-between items-baseline">
          <span className="font-medium text-slate-600">Est. Time:</span>
          <span className="font-bold text-lg text-slate-800">{routeDetails.travelTime}</span>
        </div>
        <div className="flex justify-between items-baseline">
            <span className="font-medium text-slate-600">Rate:</span>
            <span className="font-bold text-lg text-slate-800">{currency} 15.00 / km</span>
        </div>
        <div className="pt-4 border-t border-slate-200">
          <p className="text-slate-600 italic">
            "{routeDetails.description}"
          </p>
        </div>
      </div>
    </div>
  );
};