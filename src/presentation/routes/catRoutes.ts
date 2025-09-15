import { Router } from 'express';
import { CatController } from '../controllers/CatController';
import { ResponseHandler } from '../middleware/ResponseHandler';

export class CatRoutes {
  private router: Router;
  private catController: CatController;

  constructor(catController: CatController) {
    this.router = Router();
    this.catController = catController;
    this.setupRoutes();
  }

  private setupRoutes(): void {
    // GET /api/cats/random - Get random cat image
    this.router.get('/random', async (req, res) => {
      const result = await this.catController.getRandomCatImage();
      ResponseHandler.success(res, result);
    });

    // GET /api/cats/breeds - Get list of cat breeds
    this.router.get('/breeds', async (req, res) => {
      const result = await this.catController.getCatBreeds();
      ResponseHandler.success(res, result);
    });
  }

  public getRouter(): Router {
    return this.router;
  }
}
