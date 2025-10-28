export interface WeatherData {
  name: string;
  main: {
    temp: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
  sys: {
    country: string;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
}

export interface WeatherResponse {
  success: boolean;
  data?: WeatherData;
  error?: string;
  timestamp: string;
  cached?: boolean;
}

export interface WeatherQuery {
  city: string;
  units?: 'metric' | 'imperial';
}
