import { IDiscount } from '../interfaces/IDiscount';

export class DiscountContext {
  private strategy: IDiscount;

  constructor(strategy: IDiscount) {
    this.strategy = strategy;
  }

  setStrategy(strategy: IDiscount): void {
    this.strategy = strategy;
  }

  getDiscount(): number {
    return this.strategy.getDiscountPercentage();
  }
}