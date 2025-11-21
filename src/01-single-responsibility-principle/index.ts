import { Report } from './clases/Report';
import { ReportPrinter } from './clases/ReportPrinter';
import { ReportSaver } from './clases/ReportSaver';

export function demoSRP(): void {
  const reportData = [
    "Análisis de ventas del mes de octubre.",
    "Ingresos totales: $50,000.",
    "Gastos operativos: $15,000.",
    "Ganancia neta: $35,000."
  ];

  // 1. Instanciamos la clase que solo maneja el contenido
  const monthlyReport = new Report("Informe Mensual de Finanzas", reportData);

  // 2. Instanciamos el manejador de impresión
  const printer = new ReportPrinter();
  printer.printReport(monthlyReport);

  // 3. Instanciamos el manejador de guardado
  const saver = new ReportSaver();
  saver.saveToFile(monthlyReport);

  console.log("¡SRP aplicado con éxito! Las responsabilidades están separadas.");
}