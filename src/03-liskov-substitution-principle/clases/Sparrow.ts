import { IFlyingBird } from '../interfaces/IFlyingBird';

export class Sparrow implements IFlyingBird {
  makeSound(): void {
    console.log("Gorrión: ¡Pío pío!");
  }

  fly(): void {
    console.log("Gorrión: Volando alto.");
  }
}