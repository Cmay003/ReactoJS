import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Weather API endpoint
  app.get("/api/weather", async (req, res) => {
    try {
      const city = req.query.city as string;
      
      if (!city) {
        return res.status(400).json({ error: "City parameter is required" });
      }

      // Check cache first
      let cached = await storage.getWeatherByCity(city);
      
      if (cached) {
        const cacheAge = Date.now() - new Date(cached.cachedAt).getTime();
        // Cache for 1 hour
        if (cacheAge < 3600000) {
          return res.json(JSON.parse(cached.data));
        }
      }

      // Generate mock weather data (in production, would call real API)
      const weatherData = generateMockWeather(city);
      
      // Cache the result
      await storage.cacheWeather({
        city,
        data: JSON.stringify(weatherData)
      });

      res.json(weatherData);
    } catch (error) {
      console.error("Weather API error:", error);
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  // Code examples endpoint
  app.get("/api/examples", async (req, res) => {
    try {
      const examples = await storage.getCodeExamples();
      res.json(examples);
    } catch (error) {
      console.error("Examples API error:", error);
      res.status(500).json({ error: "Failed to fetch examples" });
    }
  });

  // Get single example
  app.get("/api/examples/:id", async (req, res) => {
    try {
      const example = await storage.getCodeExampleById(req.params.id);
      if (!example) {
        return res.status(404).json({ error: "Example not found" });
      }
      res.json(example);
    } catch (error) {
      console.error("Example API error:", error);
      res.status(500).json({ error: "Failed to fetch example" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

// Helper function to generate realistic mock weather data
function generateMockWeather(city: string) {
  const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain", "Clear"];
  const baseTemp = 60 + Math.floor(Math.random() * 30); // 60-90°F
  
  return {
    city: city.split(',')[0].trim(), // Take first part if "City, State" format
    temperature: baseTemp,
    condition: conditions[Math.floor(Math.random() * conditions.length)],
    humidity: 40 + Math.floor(Math.random() * 40), // 40-80%
    windSpeed: 5 + Math.floor(Math.random() * 15), // 5-20 mph
    forecast: generateForecast(baseTemp)
  };
}

function generateForecast(baseTemp: number) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain"];
  
  return days.map(day => {
    const variation = Math.floor(Math.random() * 10) - 5; // -5 to +5
    const high = baseTemp + variation + Math.floor(Math.random() * 5);
    const low = high - (10 + Math.floor(Math.random() * 10)); // 10-20° lower
    
    return {
      day,
      high,
      low,
      condition: conditions[Math.floor(Math.random() * conditions.length)]
    };
  });
}
