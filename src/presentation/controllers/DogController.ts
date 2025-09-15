import { IGetRandomDogUseCase } from '../../application/interfaces/IGetRandomDogUseCase';
import { GetDogBreedsUseCase } from '../../application/use-cases/GetDogBreedsUseCase';
import { IDogController } from '../interfaces/IDogController';

export class DogController implements IDogController {
  constructor(
    private readonly getRandomDogUseCase: IGetRandomDogUseCase,
    private readonly getDogBreedsUseCase: GetDogBreedsUseCase
  ) {}

  async getRandomDogImage(): Promise<import('../../application/dtos/GetRandomDogResponse').GetRandomDogResponse> {
    return await this.getRandomDogUseCase.execute();
  }

  async getDogBreeds(): Promise<{ breeds: string[]; count: number }> {
    return await this.getDogBreedsUseCase.execute();
  }
}
