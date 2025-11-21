import { Report } from './Report';

export class ReportPrinter {
  printReport(report: Report): void {
    console.log(`\n[INICIO DE IMPRESIÓN]`);
    console.log(report.getContentWithTitle());
    console.log(`[FIN DE IMPRESIÓN]`);
  }
}