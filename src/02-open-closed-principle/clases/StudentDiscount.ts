import { IDiscount } from '../interfaces/IDiscount';

export class StudentDiscount implements IDiscount {
  getDiscountPercentage(): number {
    return 15;
  }
}