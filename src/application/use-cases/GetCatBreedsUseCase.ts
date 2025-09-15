import { CatBreedsListAdapter } from '../../infrastructure/adapters/cat-api/CatBreedsListAdapter';
import { ExternalServiceError } from '../../domain/errors/ExternalServiceError';

export class GetCatBreedsUseCase {
  constructor(private readonly catBreedsListAdapter: CatBreedsListAdapter) {}

  async execute(): Promise<{ breeds: string[]; count: number }> {
    try {
      const breeds = await this.catBreedsListAdapter.execute();
      
      // Validate that a valid list was obtained
      if (!Array.isArray(breeds)) {
        throw new ExternalServiceError('cat-service', undefined, 'El servicio devolvió un formato de datos inválido para las razas de gatos');
      }
      
      if (breeds.length === 0) {
        throw new ExternalServiceError('cat-service', undefined, 'No se encontraron razas de gatos disponibles');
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
        'cat-service',
        undefined,
        `Error al obtener lista de razas de gatos: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }
}
