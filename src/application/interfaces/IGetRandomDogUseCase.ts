import { GetRandomDogResponse } from '../dtos/GetRandomDogResponse';

export interface IGetRandomDogUseCase {
  execute(): Promise<GetRandomDogResponse>;
}
