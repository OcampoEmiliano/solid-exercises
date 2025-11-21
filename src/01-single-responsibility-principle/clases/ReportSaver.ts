import { Report } from './Report';

export class ReportSaver {
  saveToFile(report: Report): void {
    const filename = `${report.title.toLowerCase().replace(/\s/g, '_')}.txt`;
    // En un entorno real, aquí iría la lógica de escritura de archivos.
    console.log(`\n[GUARDADO] Reporte '${report.title}' guardado con éxito en ${filename}.`);
  }
}