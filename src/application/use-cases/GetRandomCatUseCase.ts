import { CatImage } from '../../domain/entities/CatImage';
import { CatRandomImageAdapter } from '../../infrastructure/adapters/cat-api/CatRandomImageAdapter';
import { IGetRandomCatUseCase } from '../interfaces/IGetRandomCatUseCase';
import { GetRandomCatResponse } from '../dtos/GetRandomCatResponse';
import { ExternalServiceError } from '../../domain/errors/ExternalServiceError';
import { ImageNotFoundError } from '../../domain/errors/ImageNotFoundError';
import { InvalidUrlError } from '../../domain/errors/InvalidUrlError';

export class GetRandomCatUseCase implements IGetRandomCatUseCase {
  constructor(private readonly catRandomImageAdapter: CatRandomImageAdapter) {}

  async execute(): Promise<GetRandomCatResponse> {
    try {
      const imageUrl = await this.catRandomImageAdapter.execute();
      
      // Validate that a URL was obtained
      if (!imageUrl || typeof imageUrl !== 'string') {
        throw new ImageNotFoundError('No se pudo obtener una imagen válida del servicio de gatos');
      }
      
      // Create CatImage entity for validations and metadata
      const catImage = CatImage.create(imageUrl);
      
      return {
        imageUrl: catImage.url,
        breed: catImage.breed || undefined,
        timestamp: catImage.timestamp.toISOString(),
        source: catImage.isFromCatService() ? 'cat-service' : 'unknown'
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
        'cat-service',
        undefined,
        `Error al obtener imagen aleatoria de gato: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }
}
