import { IDatabase } from '../interfaces/IDatabase';

export class PostgreSQLDatabase implements IDatabase {
  connect(): void {
    console.log("  [PostgreSQL] Conexión establecida con éxito.");
  }
  getData(query: string): void {
    console.log(`  [PostgreSQL] Ejecutando consulta: "${query}"`);
  }
}