import { IDatabase } from '../interfaces/IDatabase';

export class MySQLDatabase implements IDatabase {
  connect(): void {
    console.log("  [MySQL] Conexión establecida con éxito.");
  }
  getData(query: string): void {
    console.log(`  [MySQL] Ejecutando consulta: "${query}"`);
  }
}