import { IHttpClient, IHttpClientConfig } from '../interfaces/IHttpClient';
import { ICircuitBreaker } from '../circuit-breaker/ICircuitBreaker';
import { ExternalServiceError } from '../../domain/errors/ExternalServiceError';

export class HttpClient implements IHttpClient {
  private timeout: number;
  private headers: Record<string, string>;

  constructor(
    private readonly circuitBreaker: ICircuitBreaker,
    config: IHttpClientConfig = {}
  ) {
    this.timeout = config.timeout || 5000;
    this.headers = {
      'Content-Type': 'application/json',
      ...config.headers
    };
  }

  public async get<T>(url: string): Promise<T> {
    return this.circuitBreaker.execute(async () => {
      return this.makeRequest<T>(url, 'GET');
    });
  }

  public async post<T>(url: string, data?: any): Promise<T> {
    return this.circuitBreaker.execute(async () => {
      return this.makeRequest<T>(url, 'POST', data);
    });
  }

  public async put<T>(url: string, data?: any): Promise<T> {
    return this.circuitBreaker.execute(async () => {
      return this.makeRequest<T>(url, 'PUT', data);
    });
  }

  public async delete<T>(url: string): Promise<T> {
    return this.circuitBreaker.execute(async () => {
      return this.makeRequest<T>(url, 'DELETE');
    });
  }

  private async makeRequest<T>(
    url: string, 
    method: 'GET' | 'POST' | 'PUT' | 'DELETE', 
    data?: any
  ): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const requestOptions: RequestInit = {
        method,
        headers: this.headers,
        signal: controller.signal
      };

      if (data && (method === 'POST' || method === 'PUT')) {
        requestOptions.body = JSON.stringify(data);
      }

      const response = await fetch(url, requestOptions);
      
      if (!response.ok) {
        throw new ExternalServiceError('http-client', response.status, `HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      return result as T;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /**
   * Ejecuta operaciones con fallback usando el Circuit Breaker
   */
  public async executeWithFallback<T>(operations: (() => Promise<T>)[]): Promise<T> {
    return await this.circuitBreaker.executeWithFallback(operations);
  }
}
