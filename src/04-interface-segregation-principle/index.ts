import { SimplePrinter } from './clases/SimplePrinter';
import { MultiFunctionPrinter } from './clases/MultiFunctionPrinter';

export function demoISP(): void {
  const simple = new SimplePrinter();
  const multi = new MultiFunctionPrinter();

  console.log("--- Dispositivo Simple ---");
  simple.print();

  console.log("\n--- Dispositivo Multifunción ---");
  multi.print();
  multi.scan();
  multi.fax();

  console.log("\n¡ISP aplicado con éxito! SimplePrinter solo tiene el método que necesita.");
}