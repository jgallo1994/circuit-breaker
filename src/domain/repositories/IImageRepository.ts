export interface IImageRepository {
  getRandomImage(source: string): Promise<string>;
  getImageByBreed(source: string, breed: string): Promise<string>;
  getBreedsList(source: string): Promise<string[]>;
}
