import { demoSRP } from './01-single-responsibility-principle';
import { demoOCP } from './02-open-closed-principle';
import { demoLSP } from './03-liskov-substitution-principle';
import { demoISP } from './04-interface-segregation-principle';
import { demoDIP } from './05-dependency-inversion-principle';

/**
 * Ejecuta todas las demos de los principios SOLID.
 * Se recomienda ejecutar cada demo por separado usando los scripts:
 * npm run demo:srp
 * npm run demo:ocp
 * ...
 */
function runAllDemos() {
  console.log("======================================");
  console.log("   EJECUTANDO DEMOSTRACIÓN DE PRINCIPIOS SOLID   ");

  // Ejecutar SRP
  console.log("\n--- 1. Single Responsibility Principle (SRP) Demo ---");
  demoSRP();

  // Ejecutar OCP
  console.log("\n--- 2. Open/Closed Principle (OCP) Demo ---");
  demoOCP();

  // Ejecutar LSP
  console.log("\n--- 3. Liskov Substitution Principle (LSP) Demo ---");
  demoLSP();

  // Ejecutar ISP
  console.log("\n--- 4. Interface Segregation Principle (ISP) Demo ---");
  demoISP();

  // Ejecutar DIP
  console.log("\n--- 5. Dependency Inversion Principle (DIP) Demo ---");
  demoDIP();

  console.log("        TODAS LAS DEMOS FINALIZADAS     ");
  console.log("======================================");
}

// Comentar la línea de abajo si prefieres ejecutar solo con los scripts individuales
runAllDemos();