import React, { useState, useEffect, useCallback } from 'react';
import { LocationInput } from './components/LocationInput';
import { ResultsDisplay } from './components/ResultsDisplay';
import { MapPlaceholder } from './components/MapPlaceholder';
import { History } from './components/History';
import { Header } from './components/Header';
import { SlideshowBackground } from './components/SlideshowBackground';
import { calculateRouteDetails } from './services/geminiService';
import { RouteDetails, TripHistoryItem } from './types';
import { PRICE_PER_KM, CURRENCY } from './constants';
import { backgroundImages } from './assets';

// Custom hook for state that syncs with localStorage
function useStickyState<T>(defaultValue: T, key: string): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const stickyValue = window.localStorage.getItem(key);
      return stickyValue !== null
        ? JSON.parse(stickyValue)
        : defaultValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue];
}


function App() {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [routeDetails, setRouteDetails] = useState<RouteDetails | null>(null);
  const [price, setPrice] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useStickyState<TripHistoryItem[]>([], 'tripHistory');

  const handleCalculateFare = useCallback(async () => {
    if (!pickup || !dropoff) {
      setError('Please enter both pickup and drop-off locations.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setRouteDetails(null);
    setPrice(null);

    const details = await calculateRouteDetails(pickup, dropoff);

    if (details) {
      const calculatedPrice = details.distance * PRICE_PER_KM;
      setRouteDetails(details);
      setPrice(calculatedPrice);
      
      const newHistoryItem: Omit<TripHistoryItem, 'id'> = { 
        pickup,
        dropoff,
        price: calculatedPrice,
        ...details,
      };
      setHistory(prevHistory => [{...newHistoryItem, id: Date.now()}, ...prevHistory].slice(0, 10));

    } else {
      setError('Could not calculate the route. Please try again with more specific locations.');
    }
    setIsLoading(false);
  }, [pickup, dropoff, setHistory]);

  const handleRecalculate = (item: TripHistoryItem) => {
    setPickup(item.pickup);
    setDropoff(item.dropoff);
    setRouteDetails({
        distance: item.distance,
        travelTime: item.travelTime,
        description: item.description,
    });
    setPrice(item.price);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <>
      <SlideshowBackground images={backgroundImages} />
      <div className="relative min-h-screen flex flex-col items-center justify-center font-sans p-4 bg-black bg-opacity-20">
        <Header />
        <main className="w-full max-w-4xl mx-auto mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg space-y-4">
              <LocationInput
                id="pickup"
                label="Pickup Location"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="e.g., O.R. Tambo International Airport"
              />
              <LocationInput
                id="dropoff"
                label="Drop-off Location"
                value={dropoff}
                onChange={(e) => setDropoff(e.target.value)}
                placeholder="e.g., Sandton City, Johannesburg"
              />
              <button
                onClick={handleCalculateFare}
                disabled={isLoading || !pickup || !dropoff}
                className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                {isLoading ? 'Calculating...' : 'Calculate Fare'}
              </button>
            </div>
            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">{error}</div>}
            <ResultsDisplay
              routeDetails={routeDetails}
              price={price}
              currency={CURRENCY}
              isLoading={isLoading}
            />
          </div>
          <div className="space-y-6">
             <MapPlaceholder pickup={pickup} dropoff={dropoff} />
             <History items={history} onRecalculate={handleRecalculate} onClear={clearHistory} currency={CURRENCY} />
          </div>
        </main>
      </div>
    </>
  );
}

export default App;