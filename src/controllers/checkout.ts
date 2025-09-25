import { CheckoutService } from "../services/checkout-service.js";
import { PricingService } from "../services/pricing-service.js";
import { Product } from "../models/product.js";
import { checkoutStorage } from "../utils/storage.js";

// startCheckout
export async function startCheckout(id: string, pricingService: PricingService) {
  checkoutStorage.createCheckout(id, new CheckoutService(pricingService));
  return { message: `Checkout ${id} started` };
}

// scanItem
export async function scanItem(id: string, sku: string, catalogue: Record<string, Product>) {
  const co = checkoutStorage.getCheckout(id);
  if (!co) throw { statusCode: 404, message: "Checkout not found" };
  if (!sku || !catalogue[sku]) throw { statusCode: 400, message: "Invalid SKU" };

  co.scan(catalogue[sku]);
  return { message: `Scanned ${sku}` };
}

// getTotal
export async function getTotal(id: string) {
  const co = checkoutStorage.getCheckout(id);
  if (!co) throw { statusCode: 404, message: "Checkout not found" };

  return { total: `$${co.total().toFixed(2)}` };
}
