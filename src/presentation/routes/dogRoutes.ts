import { Router } from 'express';
import { DogController } from '../controllers/DogController';
import { ResponseHandler } from '../middleware/ResponseHandler';

export class DogRoutes {
  private router: Router;
  private dogController: DogController;

  constructor(dogController: DogController) {
    this.router = Router();
    this.dogController = dogController;
    this.setupRoutes();
  }

  private setupRoutes(): void {
    // GET /api/dogs/random - Get random dog image
    this.router.get('/random', async (req, res) => {
      const result = await this.dogController.getRandomDogImage();
      ResponseHandler.success(res, result);
    });

    // GET /api/dogs/breeds - Get list of dog breeds
    this.router.get('/breeds', async (req, res) => {
      const result = await this.dogController.getDogBreeds();
      ResponseHandler.success(res, result);
    });
  }

  public getRouter(): Router {
    return this.router;
  }
}
