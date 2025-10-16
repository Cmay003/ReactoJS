import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/code-block";
import { Cloud, CloudRain, Sun, Wind, Droplets, Search, Loader2, CloudSnow } from "lucide-react";

interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: ForecastDay[];
}

interface ForecastDay {
  day: string;
  high: number;
  low: number;
  condition: string;
}

export default function WeatherDemo() {
  const [city, setCity] = useState("San Francisco");
  const [searchCity, setSearchCity] = useState("San Francisco");

  const { data: weather, isLoading } = useQuery<WeatherData>({
    queryKey: ["/api/weather", searchCity],
    enabled: searchCity.length > 0,
  });

  const handleSearch = () => {
    if (city.trim()) {
      setSearchCity(city);
    }
  };

  const getWeatherIcon = (condition: string) => {
    const lower = condition.toLowerCase();
    if (lower.includes("rain")) return <CloudRain className="h-8 w-8" />;
    if (lower.includes("cloud")) return <Cloud className="h-8 w-8" />;
    if (lower.includes("snow")) return <CloudSnow className="h-8 w-8" />;
    return <Sun className="h-8 w-8" />;
  };

  const reactoImplementation = `class WeatherApp extends Reacto.Component {
  constructor(props) {
    super(props);
    this.state = {
      city: 'San Francisco',
      weather: null,
      loading: false,
      error: null
    };
  }

  componentDidMount() {
    this.fetchWeather();
  }

  async fetchWeather() {
    this.setState({ loading: true, error: null });
    
    try {
      const response = await fetch(
        \`/api/weather?city=\${this.state.city}\`
      );
      const data = await response.json();
      this.setState({ weather: data, loading: false });
    } catch (error) {
      this.setState({ 
        error: 'Failed to fetch weather', 
        loading: false 
      });
    }
  }

  handleSearch(e) {
    e.preventDefault();
    this.fetchWeather();
  }

  render() {
    const { weather, loading, error } = this.state;

    return Reacto.h('div', { className: 'max-w-4xl mx-auto p-6' },
      Reacto.h('h1', { className: 'text-3xl font-bold mb-6' }, 
        'Weather Dashboard'
      ),

      // Search form
      Reacto.h('form', {
        className: 'flex gap-2 mb-6',
        onSubmit: (e) => this.handleSearch(e)
      },
        Reacto.h('input', {
          type: 'text',
          className: 'flex-1 px-3 py-2 border rounded',
          placeholder: 'Enter city name...',
          value: this.state.city,
          onInput: (e) => this.setState({ city: e.target.value })
        }),
        Reacto.h('button', {
          type: 'submit',
          className: 'px-4 py-2 bg-blue-500 text-white rounded'
        }, 'Search')
      ),

      // Loading state
      loading && Reacto.h('div', { 
        className: 'text-center py-8' 
      }, 'Loading...'),

      // Error state
      error && Reacto.h('div', { 
        className: 'text-red-500 py-4' 
      }, error),

      // Weather display
      weather && !loading && Reacto.h('div', {},
        // Current weather
        Reacto.h('div', { className: 'bg-blue-500 text-white p-6 rounded-lg mb-6' },
          Reacto.h('h2', { className: 'text-2xl font-bold mb-2' }, 
            weather.city
          ),
          Reacto.h('div', { className: 'text-5xl font-bold' },
            \`\${weather.temperature}°F\`
          ),
          Reacto.h('p', { className: 'text-xl' }, weather.condition)
        ),

        // Weather details
        Reacto.h('div', { className: 'grid grid-cols-2 gap-4 mb-6' },
          Reacto.h('div', { className: 'bg-white p-4 rounded border' },
            Reacto.h('p', { className: 'text-gray-600' }, 'Humidity'),
            Reacto.h('p', { className: 'text-2xl font-bold' }, 
              \`\${weather.humidity}%\`
            )
          ),
          Reacto.h('div', { className: 'bg-white p-4 rounded border' },
            Reacto.h('p', { className: 'text-gray-600' }, 'Wind Speed'),
            Reacto.h('p', { className: 'text-2xl font-bold' }, 
              \`\${weather.windSpeed} mph\`
            )
          )
        ),

        // Forecast
        Reacto.h('div', { className: 'grid grid-cols-5 gap-2' },
          ...weather.forecast.map(day =>
            Reacto.h('div', { 
              key: day.day,
              className: 'bg-white p-3 rounded border text-center' 
            },
              Reacto.h('p', { className: 'font-semibold' }, day.day),
              Reacto.h('p', { className: 'text-sm text-gray-600' }, 
                day.condition
              ),
              Reacto.h('p', { className: 'text-sm' },
                \`\${day.high}° / \${day.low}°\`
              )
            )
          )
        )
      )
    );
  }
}

Reacto.render(new WeatherApp(), '#app');`;

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h1 className="text-4xl md:text-5xl font-bold" data-testid="text-demo-title">
              Weather Dashboard Demo
            </h1>
            <Badge variant="secondary">ReactoJS Demo</Badge>
          </div>
          <p className="text-xl text-muted-foreground">
            Real-time weather data with API integration, async operations, and dynamic component composition
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Live Demo */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Live Demo</h2>
              
              {/* Search */}
              <Card className="mb-6">
                <CardContent className="p-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter city name..."
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                      data-testid="input-city"
                    />
                    <Button onClick={handleSearch} className="gap-2 hover-elevate active-elevate-2" data-testid="button-search">
                      <Search className="h-4 w-4" />
                      Search
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Loading */}
              {isLoading && (
                <div className="flex items-center justify-center py-12" data-testid="loading-indicator">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              )}

              {/* Weather Display */}
              {!isLoading && weather && (
                <div className="space-y-6">
                  {/* Current Weather */}
                  <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                    <CardContent className="p-8 space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-3xl font-bold" data-testid="text-city">
                            {weather.city}
                          </h3>
                          <p className="text-lg opacity-90" data-testid="text-condition">
                            {weather.condition}
                          </p>
                        </div>
                        <div className="opacity-90">
                          {getWeatherIcon(weather.condition)}
                        </div>
                      </div>
                      <div className="text-6xl font-bold" data-testid="text-temperature">
                        {weather.temperature}°F
                      </div>
                    </CardContent>
                  </Card>

                  {/* Weather Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="hover-elevate transition-all">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium flex items-center gap-2">
                          <Droplets className="h-4 w-4 text-primary" />
                          Humidity
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-3xl font-bold" data-testid="text-humidity">
                          {weather.humidity}%
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="hover-elevate transition-all">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium flex items-center gap-2">
                          <Wind className="h-4 w-4 text-primary" />
                          Wind Speed
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-3xl font-bold" data-testid="text-wind">
                          {weather.windSpeed} mph
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* 5-Day Forecast */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">5-Day Forecast</h3>
                    <div className="grid grid-cols-5 gap-2">
                      {weather.forecast.map((day, index) => (
                        <Card key={index} className="hover-elevate transition-all" data-testid={`forecast-day-${index}`}>
                          <CardContent className="p-3 text-center space-y-2">
                            <p className="font-semibold text-sm">{day.day}</p>
                            <div className="flex justify-center opacity-70">
                              {getWeatherIcon(day.condition)}
                            </div>
                            <div className="text-xs space-y-1">
                              <p className="font-semibold">{day.high}°</p>
                              <p className="text-muted-foreground">{day.low}°</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ReactoJS Implementation */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-4">ReactoJS Implementation</h2>
              <CodeBlock code={reactoImplementation} />
            </div>

            {/* Features Showcase */}
            <Card>
              <CardHeader>
                <CardTitle>Features Demonstrated</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Async Operations</h4>
                  <p className="text-sm text-muted-foreground">
                    Fetches weather data from API using componentDidMount lifecycle method
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Loading States</h4>
                  <p className="text-sm text-muted-foreground">
                    Manages loading and error states for better user experience
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Dynamic Data</h4>
                  <p className="text-sm text-muted-foreground">
                    Renders complex weather data structures with current conditions and forecast
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Component Lifecycle</h4>
                  <p className="text-sm text-muted-foreground">
                    Uses componentDidMount to fetch initial data when component loads
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
