import { GetRandomDogResponse } from '../../application/dtos/GetRandomDogResponse';

export interface IDogController {
  getRandomDogImage(): Promise<GetRandomDogResponse>;
  getDogBreeds(): Promise<{ breeds: string[]; count: number }>;
}
