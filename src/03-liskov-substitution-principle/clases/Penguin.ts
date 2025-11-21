import { IBird } from '../interfaces/IBird';

export class Penguin implements IBird {
  makeSound(): void {
    console.log("Pingüino: ¡Krack Krack!");
  }
  // No tiene el método fly()
}