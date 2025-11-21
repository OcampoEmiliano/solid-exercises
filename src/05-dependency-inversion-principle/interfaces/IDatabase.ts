export interface IDatabase {
  connect(): void;
  getData(query: string): void;
}