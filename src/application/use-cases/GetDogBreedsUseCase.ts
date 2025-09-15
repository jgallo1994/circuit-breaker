import { DogBreedsListAdapter } from '../../infrastructure/adapters/dog-api/DogBreedsListAdapter';
import { ExternalServiceError } from '../../domain/errors/ExternalServiceError';

export class GetDogBreedsUseCase {
  constructor(private readonly dogBreedsListAdapter: DogBreedsListAdapter) {}

  async execute(): Promise<{ breeds: string[]; count: number }> {
    try {
      const breeds = await this.dogBreedsListAdapter.execute();
      
      // Validate that a valid list was obtained
      if (!Array.isArray(breeds)) {
        throw new ExternalServiceError('El servicio devolvió un formato de datos inválido para las razas');
      }
      
      if (breeds.length === 0) {
        throw new ExternalServiceError('No se encontraron razas de perros disponibles');
      }
      
      return {
        breeds,
        count: breeds.length
      };
    } catch (error) {
      // Re-throw specific domain errors
      if (error instanceof ExternalServiceError) {
        throw error;
      }
      
      // For other errors, wrap in ExternalServiceError
      throw new ExternalServiceError(
        'dog.ceo',
        undefined,
        `Error al obtener lista de razas de perros: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }
}
