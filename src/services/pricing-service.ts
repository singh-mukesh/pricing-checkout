import { Product } from "../models/product.js";

export interface PricingRule {id: string; apply(items: Product[]): number;}

export class ThreeForTwoRule implements PricingRule {
  id: string;
  constructor(public sku: string) { this.id = `3for2-${sku}`; }
  
  apply(items: Product[]): number {
    const filtered = items.filter(p => p.sku === this.sku);
    if (!filtered.length) return 0;
    const sets = Math.floor(filtered.length / 3);
    const remainder = filtered.length % 3;
    return (sets * 2 + remainder) * filtered[0].price;
  }
}

export class BulkDiscountRule implements PricingRule {
  id: string;
  constructor(public sku: string, public threshold: number, public discountedPrice: number) { this.id = `bulk-${sku}`; }

  apply(items: Product[]): number {
    const filtered = items.filter(p => p.sku === this.sku);
    if (!filtered.length) return 0;
    const price = filtered.length > this.threshold ? this.discountedPrice : filtered[0].price;
    return filtered.length * price;
  }
}

export class DefaultRule implements PricingRule {
  id: string;
  constructor(public sku: string) { this.id = `default-${sku}`; }

  apply(items: Product[]): number {
    return items.filter(p => p.sku === this.sku).reduce((sum, p) => sum + p.price, 0);
  }
}

export class PricingService {

  private rules: PricingRule[] = [];

  getRules() { return this.rules; }
  addRule(rule: PricingRule) { this.rules.push(rule); }
  removeRule(id: string) { this.rules = this.rules.filter(r => r.id !== id); }
  clearRules() { this.rules = []; }
}
