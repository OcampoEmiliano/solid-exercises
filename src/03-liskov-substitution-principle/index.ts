import { IBird } from './interfaces/IBird';
import { IFlyingBird } from './interfaces/IFlyingBird';
import { Sparrow } from './clases/Sparrow';
import { Penguin } from './clases/Penguin';

function birdPark(bird: IBird): void {
  console.log(`\nProcesando: ${bird.constructor.name}`);
  bird.makeSound();
}

function airPark(flyingBird: IFlyingBird): void {
  console.log(`\nviendo el vuelo de: ${flyingBird.constructor.name}`);
  flyingBird.fly();
}

export function demoLSP(): void {
  const sparrow = new Sparrow();
  const penguin = new Penguin();

  birdPark(sparrow);
  birdPark(penguin);

  airPark(sparrow);


  console.log("\n¡LSP aplicado con éxito! Separando interfaces, evitamos errores de sustitución.");
}