import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/code-block";

export default function WeatherDemoReacto() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const Reacto = (window as any).Reacto;
    if (!Reacto) {
      console.error("ReactoJS not loaded");
      return;
    }

    // WeatherApp built with ReactoJS
    class WeatherApp extends Reacto.Component {
      constructor(props: any) {
        super(props);
        this.state = {
          city: 'San Francisco',
          weather: null,
          loading: false,
          error: null
        };
      }

      componentDidMount() {
        console.log("WeatherApp mounted with ReactoJS!");
        this.fetchWeather();
      }

      async fetchWeather() {
        this.setState({ loading: true, error: null });
        
        try {
          const response = await fetch(`/api/weather?city=${this.state.city}`);
          const data = await response.json();
          this.setState({ weather: data, loading: false });
          console.log("Weather data fetched and state updated!");
        } catch (error) {
          this.setState({ 
            error: 'Failed to fetch weather', 
            loading: false 
          });
        }
      }

      handleSearch(e: any) {
        e.preventDefault();
        this.fetchWeather();
      }

      getWeatherIcon(condition: string) {
        const lower = condition.toLowerCase();
        if (lower.includes('rain')) return '☂';
        if (lower.includes('cloud')) return '☁';
        if (lower.includes('snow')) return '❅';
        return '☀';
      }

      render() {
        const { weather, loading, error } = this.state;
        const isDark = document.documentElement.classList.contains('dark');

        return Reacto.h('div', { 
          className: `p-6 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-white'} border ${isDark ? 'border-slate-700' : 'border-gray-200'}`,
          style: { minHeight: '600px' }
        },
          Reacto.h('h2', { 
            className: `text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}` 
          }, 'Weather Dashboard'),
          
          // Search form
          Reacto.h('form', {
            className: 'flex gap-2 mb-6',
            onSubmit: (e: any) => this.handleSearch(e)
          },
            Reacto.h('input', {
              type: 'text',
              className: `flex-1 px-3 py-2 border rounded ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300'}`,
              placeholder: 'Enter city name...',
              value: this.state.city,
              onInput: (e: any) => this.setState({ city: e.target.value })
            }),
            Reacto.h('button', {
              type: 'submit',
              className: 'px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors'
            }, '🔍 Search')
          ),

          // Loading state
          loading && Reacto.h('div', { 
            className: `text-center py-12 ${isDark ? 'text-gray-300' : 'text-gray-700'}` 
          }, '⏳ Loading weather data...'),

          // Error state
          error && Reacto.h('div', { 
            className: 'text-red-500 py-4 px-4 bg-red-50 dark:bg-red-900/20 rounded' 
          }, `❌ ${error}`),

          // Weather display
          weather && !loading && Reacto.h('div', { className: 'space-y-6' },
            // Current weather card
            Reacto.h('div', { 
              className: 'bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg'
            },
              Reacto.h('div', { className: 'flex items-start justify-between mb-4' },
                Reacto.h('div', {},
                  Reacto.h('h3', { className: 'text-3xl font-bold' }, weather.city),
                  Reacto.h('p', { className: 'text-lg opacity-90' }, weather.condition)
                ),
                Reacto.h('div', { className: 'text-4xl' }, 
                  this.getWeatherIcon(weather.condition)
                )
              ),
              Reacto.h('div', { className: 'text-6xl font-bold' }, 
                `${weather.temperature}°F`
              )
            ),

            // Weather details grid
            Reacto.h('div', { className: 'grid grid-cols-2 gap-4' },
              Reacto.h('div', { 
                className: `p-4 rounded border ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-200'}`
              },
                Reacto.h('p', { 
                  className: `text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}` 
                }, '💧 Humidity'),
                Reacto.h('p', { 
                  className: `text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}` 
                }, `${weather.humidity}%`)
              ),
              Reacto.h('div', { 
                className: `p-4 rounded border ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-200'}`
              },
                Reacto.h('p', { 
                  className: `text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}` 
                }, '💨 Wind Speed'),
                Reacto.h('p', { 
                  className: `text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}` 
                }, `${weather.windSpeed} mph`)
              )
            ),

            // 5-day forecast
            Reacto.h('div', {},
              Reacto.h('h3', { 
                className: `text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}` 
              }, '5-Day Forecast'),
              Reacto.h('div', { className: 'grid grid-cols-5 gap-2' },
                ...weather.forecast.map((day: any) =>
                  Reacto.h('div', { 
                    key: day.day,
                    className: `p-3 rounded border text-center ${isDark ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-200'}`
                  },
                    Reacto.h('p', { 
                      className: `font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}` 
                    }, day.day),
                    Reacto.h('div', { className: 'text-2xl my-2' }, 
                      this.getWeatherIcon(day.condition)
                    ),
                    Reacto.h('p', { 
                      className: `text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}` 
                    }, `${day.high}° / ${day.low}°`)
                  )
                )
              )
            )
          )
        );
      }
    }

    // Render the WeatherApp using ReactoJS
    const app = new WeatherApp({});
    Reacto.render(app, containerRef.current);

    // Cleanup - unmount the Reacto component when React unmounts
    return () => {
      if (app && typeof app._unmount === 'function') {
        console.log("Unmounting ReactoJS WeatherApp - cleanup complete!");
        app._unmount();
      }
    };
  }, []);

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
    console.log('WeatherApp mounted!');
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

    return Reacto.h('div', { className: 'p-6' },
      Reacto.h('h2', {}, 'Weather Dashboard'),

      // Search form
      Reacto.h('form', {
        className: 'flex gap-2 mb-6',
        onSubmit: (e) => this.handleSearch(e)
      },
        Reacto.h('input', {
          type: 'text',
          placeholder: 'Enter city name...',
          value: this.state.city,
          onInput: (e) => this.setState({ city: e.target.value })
        }),
        Reacto.h('button', { type: 'submit' }, 'Search')
      ),

      // Loading/Error/Data states
      loading && Reacto.h('div', {}, 'Loading...'),
      error && Reacto.h('div', {}, error),
      
      weather && !loading && Reacto.h('div', {},
        // Current weather
        Reacto.h('div', { className: 'weather-card' },
          Reacto.h('h3', {}, weather.city),
          Reacto.h('div', {}, \`\${weather.temperature}°F\`),
          Reacto.h('p', {}, weather.condition)
        ),

        // Details
        Reacto.h('div', { className: 'grid' },
          Reacto.h('div', {},
            Reacto.h('p', {}, 'Humidity'),
            Reacto.h('p', {}, \`\${weather.humidity}%\`)
          ),
          Reacto.h('div', {},
            Reacto.h('p', {}, 'Wind Speed'),
            Reacto.h('p', {}, \`\${weather.windSpeed} mph\`)
          )
        ),

        // Forecast
        Reacto.h('div', {},
          ...weather.forecast.map(day =>
            Reacto.h('div', { key: day.day },
              Reacto.h('p', {}, day.day),
              Reacto.h('p', {}, day.condition),
              Reacto.h('p', {}, \`\${day.high}° / \${day.low}°\`)
            )
          )
        )
      )
    );
  }
}

// Render using ReactoJS
Reacto.render(new WeatherApp(), '#app');`;

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h1 className="text-4xl md:text-5xl font-bold" data-testid="text-demo-title">
              Weather Dashboard Demo
            </h1>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              Built with ReactoJS
            </Badge>
          </div>
          <p className="text-xl text-muted-foreground">
            Real-time weather data built entirely with ReactoJS - showcasing async operations, API integration, and lifecycle methods
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Live ReactoJS Demo */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Live ReactoJS Demo</h2>
              <div ref={containerRef} data-testid="reacto-weather-container" />
              <p className="mt-4 text-sm text-muted-foreground">
                👆 This weather dashboard is rendered with ReactoJS! The API calls and updates are handled by componentDidMount.
              </p>
            </div>
          </div>

          {/* ReactoJS Implementation */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-4">ReactoJS Source Code</h2>
              <CodeBlock code={reactoImplementation} />
            </div>

            {/* Features Showcase */}
            <Card>
              <CardHeader>
                <CardTitle>ReactoJS Features Demonstrated</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">✓ Async Operations</h4>
                  <p className="text-sm text-muted-foreground">
                    Fetches real weather data from API using async/await in componentDidMount
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">✓ Loading States</h4>
                  <p className="text-sm text-muted-foreground">
                    Manages loading and error states with ReactoJS state management
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">✓ Dynamic Rendering</h4>
                  <p className="text-sm text-muted-foreground">
                    Renders complex data structures with current conditions and 5-day forecast
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">✓ Lifecycle Methods</h4>
                  <p className="text-sm text-muted-foreground">
                    Uses componentDidMount to fetch data when component first loads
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
