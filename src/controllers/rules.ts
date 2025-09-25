import { IncomingMessage, ServerResponse } from "http";
import { PricingService, PricingRule, ThreeForTwoRule, BulkDiscountRule, DefaultRule } from "../services/pricing-service.js";

const parseJSON = (req: IncomingMessage) =>
  new Promise((resolve, reject) => {
    let data = "";
    req.on("data", chunk => data += chunk);
    req.on("end", () => { try { resolve(data ? JSON.parse(data) : {}); } catch(e) { reject(e); }});
  });

export async function getRules(req: IncomingMessage, res: ServerResponse, pricingService: PricingService) {
  res.end(JSON.stringify(pricingService.getRules().map(r => ({ id: r.id }))));
}

export async function addRule(req: IncomingMessage, res: ServerResponse, pricingService: any) {
  const body = await parseJSON(req);
  let rule: PricingRule;

  if (typeof body !== "object" || body === null || typeof (body as any).type !== "string") {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: "Invalid request body" }));
    return;
  }

  switch((body as any).type){
    case "3for2": rule = new ThreeForTwoRule((body as any).sku); break;
    case "bulk": rule = new BulkDiscountRule((body as any).sku, (body as any).threshold, (body as any).discountedPrice); break;
    case "default": rule = new DefaultRule((body as any).sku); break;
    default: res.statusCode=400; res.end(JSON.stringify({error:"Invalid rule type"})); return;
  }

  pricingService.addRule(rule);
  res.end(JSON.stringify({ message: "Rule added", id: rule.id }));
}

export async function removeRule(req: IncomingMessage, res: ServerResponse, pricingService: PricingService) {
  const body = await parseJSON(req);
  if (typeof body !== "object" || body === null || !("id" in body)) {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: "Rule ID required" }));
    return;
  }
  pricingService.removeRule((body as { id: string }).id);
  res.end(JSON.stringify({ message: `Rule ${(body as { id: string }).id} removed` }));
}
