import { GetRandomCatResponse } from '../dtos/GetRandomCatResponse';

export interface IGetRandomCatUseCase {
  execute(): Promise<GetRandomCatResponse>;
}
