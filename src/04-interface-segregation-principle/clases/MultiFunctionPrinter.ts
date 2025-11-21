import { IPrinter } from '../interfaces/IPrinter';
import { IScanner } from '../interfaces/IScanner';
import { IFax } from '../interfaces/IFax';

export class MultiFunctionPrinter implements IPrinter, IScanner, IFax {
  print(): void {
    console.log("MultiFunctionPrinter: Impresión en alta calidad.");
  }
  scan(): void {
    console.log("MultiFunctionPrinter: Escaneo rápido del documento.");
  }
  fax(): void {
    console.log("MultiFunctionPrinter: Enviando fax a destino.");
  }
}