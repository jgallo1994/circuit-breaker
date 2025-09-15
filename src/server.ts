import express from 'express';
import { Container } from './shared/Container';
import { Config } from './shared/Config';
import { DogRoutes } from './presentation/routes/dogRoutes';
import { CatRoutes } from './presentation/routes/catRoutes';
import { CircuitBreakerRoutes } from './presentation/routes/circuitBreakerRoutes';
import { SimpleErrorHandler } from './presentation/middleware/SimpleErrorHandler';
import { CorsMiddleware } from './presentation/middleware/CorsMiddleware';

export class Server {
  private app: express.Application;
  private port: number;

  constructor() {
    this.app = express();
    this.port = Config.getServerConfig().port;
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  private setupMiddleware(): void {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(CorsMiddleware.enable);
    
    // Logging middleware
    this.app.use((req, res, next) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
      next();
    });
  }

  private setupRoutes(): void {
    // Get instances from container
    const dogController = Container.getDogController();
    const catController = Container.getCatController();
    const circuitBreaker = Container.getCircuitBreaker();

    // Create routes
    const dogRoutes = new DogRoutes(dogController);
    const catRoutes = new CatRoutes(catController);
    const circuitBreakerRoutes = new CircuitBreakerRoutes(circuitBreaker);

    // API routes
    this.app.use('/api/dogs', dogRoutes.getRouter());
    this.app.use('/api/cats', catRoutes.getRouter());
    this.app.use('/api/circuit-breaker', circuitBreakerRoutes.getRouter());

    // Welcome route
    this.app.get('/', (req, res) => {
      res.json({
        success: true,
        message: 'Circuit Breaker API',
        version: '1.0.0',
        endpoints: {
          dogs: {
            'GET /api/dogs/random': 'Obtener imagen aleatoria de perro',
            'GET /api/dogs/breeds': 'Obtener lista de razas de perros'
          },
          cats: {
            'GET /api/cats/random': 'Obtener imagen aleatoria de gato',
            'GET /api/cats/breeds': 'Obtener lista de razas de gatos'
          },
          circuitBreaker: {
            'GET /api/circuit-breaker/status': 'Obtener estado del Circuit Breaker'
          }
        },
        timestamp: new Date().toISOString()
      });
    });

    // General health route
    this.app.get('/health', (req, res) => {
      res.json({
        success: true,
        message: 'API is healthy',
        timestamp: new Date().toISOString()
      });
    });
  }

  private setupErrorHandling(): void {
    // Handle not found routes
    this.app.use(SimpleErrorHandler.notFound);
    
    // Handle errors
    this.app.use(SimpleErrorHandler.handle);
  }

  public start(): void {
    this.app.listen(this.port, () => {
      const config = Config.getInstance();
      console.log('🚀 Circuit Breaker API Server');
      console.log('==============================');
      console.log(`📡 Servidor ejecutándose en: http://localhost:${this.port}`);
      console.log(`🌍 Entorno: ${config.server.nodeEnv}`);
      console.log(`📋 Documentación API: http://localhost:${this.port}/`);
      console.log(`🏥 Health Check: http://localhost:${this.port}/health`);
      console.log('');
      console.log('⚙️  Configuración Circuit Breaker:');
      console.log(`   Threshold: ${config.circuitBreaker.threshold}`);
      console.log(`   Timeout: ${config.circuitBreaker.timeout}ms`);
      console.log('');
      console.log('🐕 Dog API:');
      console.log(`   Base URL: ${config.dogApi.baseUrl}`);
      console.log(`   Fallback URL: ${config.dogApi.fallbackUrl}`);
      console.log('');
      console.log('🐱 Cat API:');
      console.log(`   Base URL: ${config.catApi.baseUrl}`);
      console.log(`   Fallback URL: ${config.catApi.fallbackUrl}`);
      console.log('');
      console.log('📌 Endpoints disponibles:');
      console.log('  🐕 Dogs API:');
      console.log(`    GET  http://localhost:${this.port}/api/dogs/random`);
      console.log(`    GET  http://localhost:${this.port}/api/dogs/breeds`);
      console.log('');
      console.log('  🐱 Cats API:');
      console.log(`    GET  http://localhost:${this.port}/api/cats/random`);
      console.log(`    GET  http://localhost:${this.port}/api/cats/breeds`);
      console.log('');
      console.log('  🔌 Circuit Breaker API:');
      console.log(`    GET  http://localhost:${this.port}/api/circuit-breaker/status`);
      console.log('');
      console.log('💡 Usa Postman para probar los endpoints');
    });
  }
}
