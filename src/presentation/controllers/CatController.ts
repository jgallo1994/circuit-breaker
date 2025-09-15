import { ICatController } from '../interfaces/ICatController';
import { GetRandomCatResponse } from '../../application/dtos/GetRandomCatResponse';

export class CatController implements ICatController {
  constructor(
    private readonly getRandomCatUseCase: any,
    private readonly getCatBreedsUseCase: any
  ) {}

  async getRandomCatImage(): Promise<GetRandomCatResponse> {
    return await this.getRandomCatUseCase.execute();
  }

  async getCatBreeds(): Promise<{ breeds: string[]; count: number }> {
    return await this.getCatBreedsUseCase.execute();
  }
}
