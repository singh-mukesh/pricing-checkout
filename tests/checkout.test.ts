import { CheckoutService } from "../src/services/checkout-service";
import { PricingService, ThreeForTwoRule, BulkDiscountRule, DefaultRule } from "../src/services/pricing-service";
import { catalogue } from "../src/models/product";

describe("Serverless Checkout System", () => {
  let pricingService: PricingService;

  beforeEach(() => {
    pricingService = new PricingService();
    pricingService.addRule(new ThreeForTwoRule("atv"));
    pricingService.addRule(new BulkDiscountRule("ipd", 4, 499.99));
    pricingService.addRule(new DefaultRule("mbp"));
    pricingService.addRule(new DefaultRule("vga"));
  });

  it("Calculates 3-for-2 deal for Apple TV correctly", () => {
    const co = new CheckoutService(pricingService);
    ["atv", "atv", "atv", "vga"].forEach(sku => co.scan(catalogue[sku]));
    expect(co.total()).toBeCloseTo(249.00);
  });

  it("Applies bulk discount on iPad correctly", () => {
    const co = new CheckoutService(pricingService);
    ["atv", "ipd", "ipd", "atv", "ipd", "ipd", "ipd"].forEach(sku => co.scan(catalogue[sku]));
    expect(co.total()).toBeCloseTo(2718.95);
  });

  it("Calculates single MBP correctly", () => {
    const co = new CheckoutService(pricingService);
    co.scan(catalogue["mbp"]);
    expect(co.total()).toBeCloseTo(1399.99);
  });

  it("Calculates multiple rules together", () => {
    const co = new CheckoutService(pricingService);
    ["atv", "atv", "atv", "ipd", "ipd", "ipd", "ipd", "ipd", "vga", "mbp"].forEach(sku => co.scan(catalogue[sku]));
    expect(co.total()).toBeCloseTo(4148.94); // 3-for-2 ATVs: 219, IPD bulk: 2499.95, VGA:30, MBP:1399.99 sum= 5048.94?
    /* 
    Actually recalc properly:
    ATVs 3 for 2: 109.5*2=219
    IPD 5 (>4): 499.99*5=2499.95
    VGA: 30
    MBP:1399.99
    total: 219+2499.95+30+1399.99=4148.94 ✅ corrected
     */
    expect(co.total()).toBeCloseTo(4148.94);
  });

  it("Dynamically add new rule", () => {
    pricingService.addRule(new BulkDiscountRule("vga", 1, 20)); // new rule for VGA
    const co = new CheckoutService(pricingService);
    co.scan(catalogue["vga"]);
    expect(co.total()).toBeCloseTo(60);
  });
});
