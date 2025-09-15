import { z } from 'zod';

// URL Validation
export const urlSchema = z.string().url('Invalid URL format');

// Image Request Schemas
export const dogImageRequestSchema = z.object({
  breed: z.string().min(1).max(50).optional(),
  count: z.number().int().min(1).max(10).optional()
});

export const catImageRequestSchema = z.object({
  count: z.number().int().min(1).max(10).optional()
});

// API Configuration Schema
export const apiConfigSchema = z.object({
  name: z.string().min(1),
  baseUrl: urlSchema,
  fallbackUrl: urlSchema,
  timeout: z.number().int().min(1000).max(30000),
  retries: z.number().int().min(0).max(5).optional()
});

// Circuit Breaker Configuration Schema
export const circuitBreakerConfigSchema = z.object({
  threshold: z.number().int().min(1).max(100),
  timeout: z.number().int().min(1000).max(60000)
});

// Server Configuration Schema
export const serverConfigSchema = z.object({
  port: z.number().int().min(1).max(65535),
  nodeEnv: z.enum(['development', 'production', 'test']),
  cors: z.object({
    origin: z.string().optional(),
    credentials: z.boolean().optional()
  }).optional()
});

// Environment Variables Schema
export const envSchema = z.object({
  PORT: z.string().transform(val => parseInt(val, 10)).pipe(z.number().int().min(1).max(65535)),
  NODE_ENV: z.enum(['development', 'production', 'test']),
  CIRCUIT_BREAKER_THRESHOLD: z.string().transform(val => parseInt(val, 10)).pipe(z.number().int().min(1).max(100)),
  CIRCUIT_BREAKER_TIMEOUT: z.string().transform(val => parseInt(val, 10)).pipe(z.number().int().min(1000).max(60000)),
  DOG_API_BASE_URL: urlSchema,
  DOG_API_FALLBACK_URL: urlSchema,
  HTTP_CLIENT_TIMEOUT: z.string().transform(val => parseInt(val, 10)).pipe(z.number().int().min(1000).max(30000)),
  HTTP_CLIENT_USER_AGENT: z.string().min(1).max(100)
});

// Type exports
export type DogImageRequest = z.infer<typeof dogImageRequestSchema>;
export type CatImageRequest = z.infer<typeof catImageRequestSchema>;
export type ApiConfig = z.infer<typeof apiConfigSchema>;
export type CircuitBreakerConfig = z.infer<typeof circuitBreakerConfigSchema>;
export type ServerConfig = z.infer<typeof serverConfigSchema>;
export type EnvConfig = z.infer<typeof envSchema>;
