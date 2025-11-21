import { IReport } from "../interfaces/IReport";

export class Report implements IReport{
  public content: string;

  public title: string;

  constructor(title: string, content: string[]) {
    this.title = title;
    // Generamos el contenido a partir de un array de líneas
    this.content = content.join('\n');
  }

  getContentWithTitle(): string {
    return `--- ${this.title.toUpperCase()} ---\n${this.content}`;
  }
}