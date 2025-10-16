import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Code examples for the playground
export const codeExamples = pgTable("code_examples", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  code: text("code").notNull(),
  category: text("category").notNull(), // 'component', 'state', 'events', etc.
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertCodeExampleSchema = createInsertSchema(codeExamples).omit({
  id: true,
  createdAt: true,
});

export type InsertCodeExample = z.infer<typeof insertCodeExampleSchema>;
export type CodeExample = typeof codeExamples.$inferSelect;

// Weather data cache for demo
export const weatherCache = pgTable("weather_cache", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  city: text("city").notNull().unique(),
  data: text("data").notNull(), // JSON string
  cachedAt: timestamp("cached_at").defaultNow(),
});

export const insertWeatherCacheSchema = createInsertSchema(weatherCache).omit({
  id: true,
  cachedAt: true,
});

export type InsertWeatherCache = z.infer<typeof insertWeatherCacheSchema>;
export type WeatherCache = typeof weatherCache.$inferSelect;

// Frontend-only types for the documentation
export interface LibraryFeature {
  icon: string;
  title: string;
  description: string;
}

export interface PlaygroundExample {
  id: string;
  title: string;
  code: string;
  category: string;
}

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: ForecastDay[];
}

export interface ForecastDay {
  day: string;
  high: number;
  low: number;
  condition: string;
}
