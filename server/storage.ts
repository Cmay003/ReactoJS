import { type CodeExample, type InsertCodeExample, type WeatherCache, type InsertWeatherCache } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Code examples for playground
  getCodeExamples(): Promise<CodeExample[]>;
  getCodeExampleById(id: string): Promise<CodeExample | undefined>;
  createCodeExample(example: InsertCodeExample): Promise<CodeExample>;
  
  // Weather cache
  getWeatherByCity(city: string): Promise<WeatherCache | undefined>;
  cacheWeather(weather: InsertWeatherCache): Promise<WeatherCache>;
}

export class MemStorage implements IStorage {
  private codeExamples: Map<string, CodeExample>;
  private weatherCache: Map<string, WeatherCache>;

  constructor() {
    this.codeExamples = new Map();
    this.weatherCache = new Map();
    
    // Initialize with some example code snippets
    this.seedExamples();
  }

  private seedExamples() {
    const examples: Omit<CodeExample, "id" | "createdAt">[] = [
      {
        title: "Counter Component",
        description: "Basic state management example",
        code: `class Counter extends Reacto.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return Reacto.h('div', {},
      Reacto.h('h1', {}, \`Count: \${this.state.count}\`),
      Reacto.h('button', {
        onClick: () => this.setState({ count: this.state.count + 1 })
      }, 'Increment')
    );
  }
}`,
        category: "component"
      },
      {
        title: "Event Handling",
        description: "Working with user interactions",
        code: `const button = Reacto.h('button', {
  onClick: (e) => console.log('Clicked!'),
  onMouseEnter: (e) => e.target.style.backgroundColor = 'blue'
}, 'Interactive Button');`,
        category: "events"
      }
    ];

    examples.forEach(example => {
      const id = randomUUID();
      this.codeExamples.set(id, {
        ...example,
        id,
        createdAt: new Date()
      });
    });
  }

  async getCodeExamples(): Promise<CodeExample[]> {
    return Array.from(this.codeExamples.values());
  }

  async getCodeExampleById(id: string): Promise<CodeExample | undefined> {
    return this.codeExamples.get(id);
  }

  async createCodeExample(insertExample: InsertCodeExample): Promise<CodeExample> {
    const id = randomUUID();
    const example: CodeExample = {
      ...insertExample,
      id,
      createdAt: new Date()
    };
    this.codeExamples.set(id, example);
    return example;
  }

  async getWeatherByCity(city: string): Promise<WeatherCache | undefined> {
    return this.weatherCache.get(city.toLowerCase());
  }

  async cacheWeather(insertWeather: InsertWeatherCache): Promise<WeatherCache> {
    const id = randomUUID();
    const weather: WeatherCache = {
      ...insertWeather,
      id,
      cachedAt: new Date()
    };
    this.weatherCache.set(insertWeather.city.toLowerCase(), weather);
    return weather;
  }
}

export const storage = new MemStorage();
