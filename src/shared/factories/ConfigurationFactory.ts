import { CircuitBreakerConfig } from '../../infrastructure/circuit-breaker/CircuitBreakerConfig';
import { ApiUrl } from '../../domain/value-objects/ApiUrl';
import { IConfigurationFactory } from './IConfigurationFactory';
import { IHttpClientConfig } from './IHttpClientConfig';

export class ConfigurationFactory implements IConfigurationFactory {
  constructor(private readonly config: {
    circuitBreakerThreshold: number;
    circuitBreakerTimeout: number;
    primaryApiUrl: string;
    fallbackApiUrl: string;
    httpTimeout: number;
    httpUserAgent: string;
  }) {}

  createCircuitBreakerConfig(): CircuitBreakerConfig {
    return CircuitBreakerConfig.create(
      this.config.circuitBreakerThreshold,
      this.config.circuitBreakerTimeout
    );
  }

  createPrimaryApiUrl(): ApiUrl {
    return ApiUrl.create(this.config.primaryApiUrl);
  }

  createFallbackApiUrl(): ApiUrl {
    return ApiUrl.create(this.config.fallbackApiUrl);
  }

  getHttpClientConfig(): IHttpClientConfig {
    return {
      timeout: this.config.httpTimeout,
      userAgent: this.config.httpUserAgent
    };
  }
}
