import { Product } from "../models/product.js";
import { PricingService } from "./pricing-service.js";

export class CheckoutService {
  private items: Product[] = [];
  constructor(private pricingService: PricingService) {}

  scan(product: Product) { this.items.push(product); }

  total(): number { return this.pricingService.getRules().reduce((sum, rule) => sum + rule.apply(this.items), 0); }

  getItems(): Product[] { return this.items; }
}