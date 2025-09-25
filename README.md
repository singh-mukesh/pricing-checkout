# 🛒 Serverless Checkout System

A serverless-ready **Checkout System** built with **TypeScript** and **Node.js** (no frameworks).  
Implements flexible pricing rules for an online Apple Store simulation.  

---

## 📦 Features
- Flexible **pricing rules**:
  - **Apple TV (atv)** → Buy 3 for the price of 2.
  - **Super iPad (ipd)** → Bulk discount ($499.99 each if more than 4 purchased).
  - Rules can be updated easily in `services/pricing-service.ts`.
- Product catalog defined in `models`.
- Clean **MVC-like structure**:
  - `services/` → Business logic 
  - `models/` → Data models 
  - `handler.ts` → Serverless entry point
- **Serverless Framework** integration (`serverless.yaml` included).
- **Unit tests** with Jest + ts-jest.

---

## Getting Started

### Install dependencies
```bash
npm install

npm run test
