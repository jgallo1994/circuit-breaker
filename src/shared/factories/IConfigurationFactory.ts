import { CircuitBreakerConfig } from '../../infrastructure/circuit-breaker/CircuitBreakerConfig';
import { ApiUrl } from '../../domain/value-objects/ApiUrl';
import { IHttpClientConfig } from './IHttpClientConfig';

export interface IConfigurationFactory {
  createCircuitBreakerConfig(): CircuitBreakerConfig;
  createPrimaryApiUrl(): ApiUrl;
  createFallbackApiUrl(): ApiUrl;
  getHttpClientConfig(): IHttpClientConfig;
}
