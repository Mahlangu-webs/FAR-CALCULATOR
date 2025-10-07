import React from 'react';
import { LOGO_URL } from '../assets';

export const Header: React.FC = () => {
  return (
    <header className="py-4 px-8 text-center">
      <div className="inline-flex flex-col sm:flex-row items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm p-4 sm:p-3 rounded-2xl shadow-lg">
        <img 
            src={LOGO_URL} 
            alt="Matlet Shuttle Service Far Cal Logo" 
            className="h-24 w-auto"
        />
        <h1 className="text-white text-2xl md:text-3xl font-bold mt-2 sm:mt-0 sm:ml-4 text-center sm:text-left tracking-wide">
          Matlet Shuttle Service Far Cal
        </h1>
      </div>
    </header>
  );
};
