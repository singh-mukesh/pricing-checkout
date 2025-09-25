import { CheckoutService } from "../services/checkout-service.js";

class CheckoutStorage {
  private checkouts: Record<string, CheckoutService> = {};

  createCheckout(id: string, co: CheckoutService) {
    this.checkouts[id] = co;
    console.log("Checkout created:", id, "Available checkouts:", Object.keys(this.checkouts));
  }

  getCheckout(id: string): CheckoutService | undefined {
    console.log("Fetching checkout:", id, "Available checkouts:", Object.keys(this.checkouts));
    return this.checkouts[id];
  }
}

export const checkoutStorage = new CheckoutStorage();
