import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { PricingService } from "./services/pricing-service.js";
import { catalogue } from "./models/product.js";
import { startCheckout, scanItem, getTotal } from "./controllers/checkout.js";

const pricingService = new PricingService();

export const checkoutHandler = async (event: any): Promise<APIGatewayProxyResult> => {
  const pathParts = (event.requestContext.http.path?.split("?")[0].split("/") || []).filter(Boolean);
  const method = event.requestContext.http.method;
  const body = event.body ? JSON.parse(event.body) : {};

  try {console.log("body",event.body)
    if (pathParts[0] === "checkout") {
      const id = pathParts[1];
      const action = pathParts[2] || "start";

      if (method === "POST" && action === "start") {
        const result = await startCheckout(id, pricingService);
        return { statusCode: 200, body: JSON.stringify(result), headers: { "Content-Type": "application/json" } };
      }
      if (method === "POST" && action === "scan") {
        const result = await scanItem(id, body.sku, catalogue);
        return { statusCode: 200, body: JSON.stringify(result), headers: { "Content-Type": "application/json" } };
      }
      if (method === "GET" && action === "total") {
        const result = await getTotal(id);
        return { statusCode: 200, body: JSON.stringify(result), headers: { "Content-Type": "application/json" } };
      }
      return { statusCode: 404, body: JSON.stringify({ error: "Route not found" }), headers: { "Content-Type": "application/json" } };
    }

    return { statusCode: 404, body: JSON.stringify({ error: "Route not found" }), headers: { "Content-Type": "application/json" } };
  } catch (err: any) {
    return { statusCode: err.statusCode || 500, body: JSON.stringify({ error: err.message || err }), headers: { "Content-Type": "application/json" } };
  }
};
