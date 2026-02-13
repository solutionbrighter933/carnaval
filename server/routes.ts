import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

const UMBRELLA_BASE = "https://api-gateway.umbrellapag.com/api";
const UMBRELLA_API_KEY = process.env.UMBRELLA_API_KEY || "";

async function umbrellaFetch(path: string, options: RequestInit = {}) {
  const res = await fetch(`${UMBRELLA_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-api-key": UMBRELLA_API_KEY,
      "User-Agent": "UMBRELLAB2B/1.0",
      ...options.headers,
    },
  });
  return res.json();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/orders", async (req, res) => {
    try {
      const data = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(data);
      res.status(201).json(order);
    } catch (e) {
      if (e instanceof ZodError) {
        res.status(400).json({ message: fromZodError(e).message });
      } else {
        res.status(500).json({ message: "Erro ao criar pedido" });
      }
    }
  });

  app.get("/api/orders", async (_req, res) => {
    const orders = await storage.getOrders();
    res.json(orders);
  });

  app.get("/api/orders/:id", async (req, res) => {
    const order = await storage.getOrder(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }
    res.json(order);
  });

  app.post("/api/pix/create", async (req, res) => {
    try {
      const { customerName, customerPhone, customerAddress, weight, chocolate, filling } = req.body;

      if (!customerName || !customerPhone || !customerAddress || !weight || !chocolate || !filling) {
        return res.status(400).json({ message: "Dados obrigatórios faltando" });
      }

      const w = Number(weight);
      if (isNaN(w) || w < 200 || w > 500 || w % 50 !== 0) {
        return res.status(400).json({ message: "Peso inválido" });
      }

      const BASE_PRICE = 89.98;
      const PRICE_PER_GRAM = 0.40;
      const fullPrice = BASE_PRICE + (w - 200) * PRICE_PER_GRAM;
      const pixPrice = Math.round(fullPrice * 0.7 * 100) / 100;

      const productRes = await umbrellaFetch("/user/products", {
        method: "POST",
        body: JSON.stringify({
          title: `Ovo de Páscoa ${chocolate} ${w}g - ${filling}`,
          description: `Ovo personalizado ${w}g, chocolate ${chocolate}, recheio ${filling}`,
          shippingType: "PHYSICAL",
          status: "ACTIVE",
          unitPrice: pixPrice,
          maxInstallments: 1,
          paymentMethod: { PIX: true, CREDIT_CARD: false, BOLETO: false },
        }),
      });

      if (productRes.error) {
        console.error("Umbrella product error:", productRes);
        return res.status(400).json({ message: "Erro ao criar produto", details: productRes });
      }

      const linkId = productRes.data?.uniqueProductLinkId;
      if (!linkId) {
        return res.status(400).json({ message: "Erro: linkId não retornado", details: productRes });
      }

      const orderRes = await umbrellaFetch(`/public/checkout/create-order/${linkId}`, {
        method: "POST",
      });

      if (orderRes.error) {
        console.error("Umbrella order error:", orderRes);
        return res.status(400).json({ message: "Erro ao criar pedido de checkout", details: orderRes });
      }

      const orderId = orderRes.data?.id;
      if (!orderId) {
        return res.status(400).json({ message: "Erro: orderId não retornado", details: orderRes });
      }

      const nameParts = customerName.trim().split(" ");
      const paymentRes = await umbrellaFetch(`/public/checkout/payment/${orderId}`, {
        method: "POST",
        body: JSON.stringify({
          fullName: customerName,
          document: "00000000000",
          email: "cliente@cacaudipasqua.com.br",
          phone: customerPhone.replace(/\D/g, ""),
          zipCode: "95670000",
          street: customerAddress,
          streetNumber: "0",
          neighborhood: "Centro",
          complement: "",
          city: "Gramado",
          state: "RS",
          country: "BR",
          paymentMethod: "pix",
          installments: 1,
        }),
      });

      if (paymentRes.error) {
        console.error("Umbrella payment error:", paymentRes);
        return res.status(400).json({ message: "Erro ao gerar pagamento PIX", details: paymentRes });
      }

      const payment = paymentRes.data?.order?.payment;
      res.json({
        success: true,
        paymentId: payment?.id,
        qrCode: payment?.qrCode || payment?.pix?.qrCode,
        pixCode: payment?.pix?.qrCodeBase64 || payment?.pix?.payload || payment?.pix?.qrCode,
        payUrl: payment?.payUrl,
        status: payment?.status,
        amount: pixPrice,
      });
    } catch (e: any) {
      console.error("PIX creation error:", e);
      res.status(500).json({ message: "Erro interno ao processar pagamento PIX", error: e.message });
    }
  });

  return httpServer;
}
