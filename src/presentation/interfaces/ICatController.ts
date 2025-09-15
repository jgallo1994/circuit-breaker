import { GetRandomCatResponse } from '../../application/dtos/GetRandomCatResponse';

export interface ICatController {
  getRandomCatImage(): Promise<GetRandomCatResponse>;
  getCatBreeds(): Promise<{ breeds: string[]; count: number }>;
}
