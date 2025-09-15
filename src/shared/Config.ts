import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

export interface IConfig {
  server: {
    port: number;
    nodeEnv: string;
  };
  circuitBreaker: {
    threshold: number;
    timeout: number;
  };
  dogApi: {
    baseUrl: string;
    fallbackUrl: string;
  };
  catApi: {
    baseUrl: string;
    fallbackUrl: string;
  };
  httpClient: {
    timeout: number;
    userAgent: string;
  };
}

export class Config {
  private static instance: IConfig;

  public static getInstance(): IConfig {
    if (!this.instance) {
      this.instance = {
        server: {
          port: parseInt(process.env.PORT || '3000'),
          nodeEnv: process.env.NODE_ENV || 'development'
        },
        circuitBreaker: {
          threshold: parseInt(process.env.CIRCUIT_BREAKER_THRESHOLD || '3'),
          timeout: parseInt(process.env.CIRCUIT_BREAKER_TIMEOUT || '5000')
        },
        dogApi: {
          baseUrl: process.env.DOG_API_BASE_URL || 'https://dog.ceo/api',
          fallbackUrl: process.env.DOG_API_FALLBACK_URL || 'https://dog.ceo/api'
        },
        catApi: {
          baseUrl: process.env.CAT_API_BASE_URL || 'https://api.thecatapi.com/v1',
          fallbackUrl: process.env.CAT_API_FALLBACK_URL || 'https://cataas.com/cat'
        },
        httpClient: {
          timeout: parseInt(process.env.HTTP_CLIENT_TIMEOUT || '3000'),
          userAgent: process.env.HTTP_CLIENT_USER_AGENT || 'CircuitBreakerAPI/1.0'
        }
      };
    }
    return this.instance;
  }

  public static getServerConfig() {
    return this.getInstance().server;
  }

  public static getCircuitBreakerConfig() {
    return this.getInstance().circuitBreaker;
  }

  public static getDogApiConfig() {
    return this.getInstance().dogApi;
  }

  public static getCatApiConfig() {
    return this.getInstance().catApi;
  }

  public static getHttpClientConfig() {
    return this.getInstance().httpClient;
  }
}
