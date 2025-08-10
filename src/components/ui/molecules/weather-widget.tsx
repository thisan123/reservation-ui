import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './card';
import { Cloud, CloudRain, Sun, Wind, Thermometer, Droplets } from 'lucide-react';
import { Weather } from '@/types/tennis';

const weatherIcons = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
  windy: Wind,
};

export interface WeatherWidgetProps {
  weather: Weather;
  className?: string;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({
  weather,
  className
}) => {
  const Icon = weatherIcons[weather.condition];

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Icon className="w-5 h-5" />
          Current Weather
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-orange-500" />
            <span className="text-2xl font-semibold">
              {weather.temperature}°C
            </span>
          </div>
          <div className="text-right text-sm text-muted-foreground capitalize">
            {weather.condition}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-500" />
            <span>Humidity: {weather.humidity}%</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-gray-500" />
            <span>Wind: {weather.windSpeed} km/h</span>
          </div>
        </div>

        {weather.forecast.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2">Next 3 Hours</h4>
            <div className="flex gap-2">
              {weather.forecast.slice(0, 3).map((forecast, index) => {
                const ForecastIcon = weatherIcons[forecast.condition];
                return (
                  <div key={index} className="flex-1 text-center p-2 bg-muted rounded">
                    <div className="text-xs text-muted-foreground">
                      {forecast.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <ForecastIcon className="w-4 h-4 mx-auto my-1" />
                    <div className="text-sm font-medium">
                      {forecast.temperature}°C
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
