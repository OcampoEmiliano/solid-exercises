import { IDatabase } from '../interfaces/IDatabase';

export class App {
  private db: IDatabase;

  constructor(database: IDatabase) {
    this.db = database;
  }

  start(): void {
    console.log("Iniciando aplicación de alto nivel...");
    this.db.connect();
    this.db.getData("SELECT * FROM users;");
    console.log("Aplicación lista para operar.");
  }
}