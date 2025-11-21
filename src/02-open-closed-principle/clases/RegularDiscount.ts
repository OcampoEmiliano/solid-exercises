import { IDiscount } from '../interfaces/IDiscount';

export class RegularDiscount implements IDiscount {
  getDiscountPercentage(): number {
    return 10;
  }
}