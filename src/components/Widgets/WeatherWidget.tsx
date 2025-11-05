import React from 'react';
import { useApp } from '../../context/AppContext';
import { Cloud, Droplets, Wind } from 'lucide-react';

export const WeatherWidget: React.FC = () => {
  const { weather } = useApp();

  if (!weather) {
    return (
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-sm opacity-90">{weather.location}</p>
          <p className="text-2xl font-bold">{weather.temperature}°C</p>
        </div>
        <div className="text-3xl">{weather.icon}</div>
      </div>
      
      <p className="text-sm opacity-90 mb-3">{weather.condition}</p>
      
      <div className="flex items-center justify-between text-xs opacity-75">
        <div className="flex items-center space-x-1">
          <Droplets className="h-3 w-3" />
          <span>{weather.humidity}%</span>
        </div>
        <div className="flex items-center space-x-1">
          <Wind className="h-3 w-3" />
          <span>{weather.windSpeed} km/h</span>
        </div>
      </div>
    </div>
  );
};