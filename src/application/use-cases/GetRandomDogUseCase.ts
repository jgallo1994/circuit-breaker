import { DogImage } from '../../domain/entities/DogImage';
import { DogRandomImageAdapter } from '../../infrastructure/adapters/dog-api/DogRandomImageAdapter';
import { IGetRandomDogUseCase } from '../interfaces/IGetRandomDogUseCase';
import { GetRandomDogResponse } from '../dtos/GetRandomDogResponse';
import { ExternalServiceError } from '../../domain/errors/ExternalServiceError';
import { ImageNotFoundError } from '../../domain/errors/ImageNotFoundError';
import { InvalidUrlError } from '../../domain/errors/InvalidUrlError';

export class GetRandomDogUseCase implements IGetRandomDogUseCase {
  constructor(private readonly dogRandomImageAdapter: DogRandomImageAdapter) {}

  async execute(): Promise<GetRandomDogResponse> {
    try {
      const imageUrl = await this.dogRandomImageAdapter.execute();
      
      // Validate that a URL was obtained
      if (!imageUrl || typeof imageUrl !== 'string') {
        throw new ImageNotFoundError('No se pudo obtener una imagen válida del servicio');
      }
      
      // Create DogImage entity for validations and metadata
      const dogImage = DogImage.create(imageUrl);
      
      return {
        imageUrl: dogImage.url,
        breed: dogImage.breed,
        timestamp: dogImage.timestamp.toISOString(),
        source: dogImage.isFromDogCeo ? 'dog.ceo' : 'unknown'
      };
    } catch (error) {
      // Re-throw specific domain errors
      if (error instanceof ImageNotFoundError || 
          error instanceof InvalidUrlError || 
          error instanceof ExternalServiceError) {
        throw error;
      }
      
      // For other errors, wrap in ExternalServiceError
      throw new ExternalServiceError(
        'dog.ceo',
        undefined,
        `Error al obtener imagen aleatoria de perro: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }
}
