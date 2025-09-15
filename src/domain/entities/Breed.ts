import { ValidationError } from '../errors/ValidationError';

export class Breed {
  private constructor(
    private readonly _name: string,
    private readonly _subBreeds: string[] = [],
    private readonly _source: string
  ) {
    this.validateBreed(_name);
  }

  public static create(name: string, subBreeds: string[] = [], source: string): Breed {
    return new Breed(name, subBreeds, source);
  }

  public static fromApiResponse(
    breedsData: Record<string, string[]>,
    source: string
  ): Breed[] {
    return Object.entries(breedsData).map(([name, subBreeds]) => 
      new Breed(name, subBreeds, source)
    );
  }

  get name(): string {
    return this._name;
  }

  get subBreeds(): string[] {
    return [...this._subBreeds]; // Return copy to prevent mutation
  }

  get source(): string {
    return this._source;
  }

  get hasSubBreeds(): boolean {
    return this._subBreeds.length > 0;
  }

  get totalVariations(): number {
    return this._subBreeds.length + 1; // +1 for the main breed
  }

  public getDisplayName(): string {
    return this._name.charAt(0).toUpperCase() + this._name.slice(1);
  }

  public getSubBreedDisplayName(subBreed: string): string {
    return `${this.getDisplayName()} ${subBreed.charAt(0).toUpperCase() + subBreed.slice(1)}`;
  }

  public hasSubBreed(subBreed: string): boolean {
    return this._subBreeds.includes(subBreed);
  }

  public toPlainObject() {
    return {
      name: this._name,
      displayName: this.getDisplayName(),
      subBreeds: this._subBreeds,
      source: this._source,
      hasSubBreeds: this.hasSubBreeds,
      totalVariations: this.totalVariations
    };
  }

  public equals(other: Breed): boolean {
    return this._name === other._name && this._source === other._source;
  }

  private validateBreed(name: string): void {
    if (!name || name.trim() === '') {
      throw ValidationError.emptyBreedName();
    }

    if (name.length > 50) {
      throw ValidationError.breedNameTooLong(name, 50);
    }

    if (!/^[a-zA-Z0-9\s\-]+$/.test(name)) {
      throw ValidationError.invalidBreedNameCharacters(name);
    }
  }
}
