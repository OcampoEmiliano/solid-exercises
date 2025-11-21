import { App } from './clases/App';
import { MySQLDatabase } from './clases/MySQLDatabase';
import { PostgreSQLDatabase } from './clases/PostgreSQLDatabase';

export function demoDIP(): void {
  console.log("--- Configuración 1: Usando MySQL ---");
  const mySql = new MySQLDatabase();
  const app1 = new App(mySql);
  app1.start();

  console.log("\n--- Configuración 2: Usando PostgreSQL ---");
  // Cambiamos la dependencia SIN modificar la clase App.
  const postgreSql = new PostgreSQLDatabase();
  const app2 = new App(postgreSql);
  app2.start();

  console.log("\n¡DIP aplicado con éxito! La App depende de la abstracción IDatabase.");
}