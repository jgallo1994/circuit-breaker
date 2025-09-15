import { CircuitBreaker } from '../infrastructure/circuit-breaker/CircuitBreaker';
import { HttpClient } from '../infrastructure/http/HttpClient';
import { DogRandomImageAdapter } from '../infrastructure/adapters/dog-api/DogRandomImageAdapter';
import { DogBreedsListAdapter } from '../infrastructure/adapters/dog-api/DogBreedsListAdapter';
import { CatRandomImageAdapter } from '../infrastructure/adapters/cat-api/CatRandomImageAdapter';
import { CatBreedsListAdapter } from '../infrastructure/adapters/cat-api/CatBreedsListAdapter';
import { IApiAdapterConfig } from '../infrastructure/adapters/BaseApiAdapter';
import { GetRandomDogUseCase } from '../application/use-cases/GetRandomDogUseCase';
import { GetDogBreedsUseCase } from '../application/use-cases/GetDogBreedsUseCase';
import { GetRandomCatUseCase } from '../application/use-cases/GetRandomCatUseCase';
import { GetCatBreedsUseCase } from '../application/use-cases/GetCatBreedsUseCase';
import { DogController } from '../presentation/controllers/DogController';
import { CatController } from '../presentation/controllers/CatController';
import { Config } from './Config';
import { ConfigurationFactory } from './factories/ConfigurationFactory';
import { IConfigurationFactory } from './factories/IConfigurationFactory';

export class Container {
  private static configurationFactory: IConfigurationFactory;
  private static circuitBreaker: CircuitBreaker;
  private static httpClient: HttpClient;
  private static dogRandomImageAdapter: DogRandomImageAdapter;
  private static dogBreedsListAdapter: DogBreedsListAdapter;
  private static catRandomImageAdapter: CatRandomImageAdapter;
  private static catBreedsListAdapter: CatBreedsListAdapter;
  private static getRandomDogUseCase: GetRandomDogUseCase;
  private static getDogBreedsUseCase: GetDogBreedsUseCase;
  private static getRandomCatUseCase: GetRandomCatUseCase;
  private static getCatBreedsUseCase: GetCatBreedsUseCase;
  private static dogController: DogController;
  private static catController: CatController;

  private static getConfigurationFactory(): IConfigurationFactory {
    if (!this.configurationFactory) {
      const config = Config.getInstance();
      this.configurationFactory = new ConfigurationFactory({
        circuitBreakerThreshold: config.circuitBreaker.threshold,
        circuitBreakerTimeout: config.circuitBreaker.timeout,
        primaryApiUrl: config.dogApi.baseUrl,
        fallbackApiUrl: config.dogApi.fallbackUrl,
        httpTimeout: config.httpClient.timeout,
        httpUserAgent: config.httpClient.userAgent
      });
    }
    return this.configurationFactory;
  }

  static getCircuitBreaker(): CircuitBreaker {
    if (!this.circuitBreaker) {
      const config = this.getConfigurationFactory().createCircuitBreakerConfig();
      this.circuitBreaker = new CircuitBreaker(config.threshold, config.timeoutMs);
    }
    return this.circuitBreaker;
  }

  static getHttpClient(): HttpClient {
    if (!this.httpClient) {
      const config = this.getConfigurationFactory().getHttpClientConfig();
      this.httpClient = new HttpClient(this.getCircuitBreaker(), {
        timeout: config.timeout,
        headers: {
          'User-Agent': config.userAgent
        }
      });
    }
    return this.httpClient;
  }

  static getDogRandomImageAdapter(): DogRandomImageAdapter {
    if (!this.dogRandomImageAdapter) {
      const factory = this.getConfigurationFactory();
      this.dogRandomImageAdapter = new DogRandomImageAdapter(
        this.getHttpClient(),
        {
          baseUrl: factory.createPrimaryApiUrl().value,
          fallbackUrl: factory.createFallbackApiUrl().value
        } as IApiAdapterConfig
      );
    }
    return this.dogRandomImageAdapter;
  }

  static getDogBreedsListAdapter(): DogBreedsListAdapter {
    if (!this.dogBreedsListAdapter) {
      const factory = this.getConfigurationFactory();
      this.dogBreedsListAdapter = new DogBreedsListAdapter(
        this.getHttpClient(),
        {
          baseUrl: factory.createPrimaryApiUrl().value,
          fallbackUrl: factory.createFallbackApiUrl().value
        } as IApiAdapterConfig
      );
    }
    return this.dogBreedsListAdapter;
  }

  static getCatRandomImageAdapter(): CatRandomImageAdapter {
    if (!this.catRandomImageAdapter) {
      const config = Config.getInstance();
      this.catRandomImageAdapter = new CatRandomImageAdapter(
        this.getHttpClient(),
        {
          baseUrl: config.catApi.baseUrl,
          fallbackUrl: config.catApi.fallbackUrl
        } as IApiAdapterConfig
      );
    }
    return this.catRandomImageAdapter;
  }

  static getCatBreedsListAdapter(): CatBreedsListAdapter {
    if (!this.catBreedsListAdapter) {
      const config = Config.getInstance();
      this.catBreedsListAdapter = new CatBreedsListAdapter(
        this.getHttpClient(),
        {
          baseUrl: config.catApi.baseUrl,
          fallbackUrl: config.catApi.fallbackUrl
        } as IApiAdapterConfig
      );
    }
    return this.catBreedsListAdapter;
  }

  static getGetRandomDogUseCase(): GetRandomDogUseCase {
    if (!this.getRandomDogUseCase) {
      this.getRandomDogUseCase = new GetRandomDogUseCase(
        this.getDogRandomImageAdapter()
      );
    }
    return this.getRandomDogUseCase;
  }

  static getGetDogBreedsUseCase(): GetDogBreedsUseCase {
    if (!this.getDogBreedsUseCase) {
      this.getDogBreedsUseCase = new GetDogBreedsUseCase(
        this.getDogBreedsListAdapter()
      );
    }
    return this.getDogBreedsUseCase;
  }

  static getGetRandomCatUseCase(): GetRandomCatUseCase {
    if (!this.getRandomCatUseCase) {
      this.getRandomCatUseCase = new GetRandomCatUseCase(
        this.getCatRandomImageAdapter()
      );
    }
    return this.getRandomCatUseCase;
  }

  static getGetCatBreedsUseCase(): GetCatBreedsUseCase {
    if (!this.getCatBreedsUseCase) {
      this.getCatBreedsUseCase = new GetCatBreedsUseCase(
        this.getCatBreedsListAdapter()
      );
    }
    return this.getCatBreedsUseCase;
  }

  static getDogController(): DogController {
    if (!this.dogController) {
      this.dogController = new DogController(
        this.getGetRandomDogUseCase(),
        this.getGetDogBreedsUseCase()
      );
    }
    return this.dogController;
  }

  static getCatController(): CatController {
    if (!this.catController) {
      this.catController = new CatController(
        this.getGetRandomCatUseCase(),
        this.getGetCatBreedsUseCase()
      );
    }
    return this.catController;
  }
}
