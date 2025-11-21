// src/02-open-closed-principle/index.ts

import { DiscountContext } from './clases/DiscountContext';
import { RegularDiscount } from './clases/RegularDiscount';
import { VipDiscount } from './clases/VipDiscount';
import { StudentDiscount } from './clases/StudentDiscount';

export function demoOCP(): void {
  // Inicializamos con un descuento regular
  let discountProcessor = new DiscountContext(new RegularDiscount());
  console.log(`Cliente Regular obtiene: ${discountProcessor.getDiscount()}% de descuento.`);

  // Cambiamos a VIP (extensión)
  discountProcessor.setStrategy(new VipDiscount());
  console.log(`Cliente VIP obtiene: ${discountProcessor.getDiscount()}% de descuento.`);

  // Agregamos un nuevo descuento (Student) sin modificar DiscountContext (abierto a extensión)
  discountProcessor.setStrategy(new StudentDiscount());
  console.log(`Estudiante obtiene: ${discountProcessor.getDiscount()}% de descuento.`);

  console.log("¡OCP aplicado con éxito! Agregamos 'StudentDiscount' sin modificar 'DiscountContext'.");
}