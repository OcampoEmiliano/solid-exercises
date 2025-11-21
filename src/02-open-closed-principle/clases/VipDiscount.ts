import { IDiscount } from '../interfaces/IDiscount';

export class VipDiscount implements IDiscount {
  getDiscountPercentage(): number {
    return 20;
  }
}