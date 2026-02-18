import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";
import multer from "multer";
import OpenAI from "openai";

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

function getOpenAI() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OPENAI_API_KEY não configurada");
  return new OpenAI({ apiKey });
}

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
      const { customerName, customerPhone, customerCpf, customerAddress, weight, chocolate, filling } = req.body;

      if (!customerName || !customerPhone || !customerCpf || !customerAddress || !weight || !chocolate || !filling) {
        return res.status(400).json({ message: "Dados obrigatórios faltando" });
      }

      const w = Number(weight);
      if (isNaN(w) || w < 200 || w > 500 || w % 50 !== 0) {
        return res.status(400).json({ message: "Peso inválido" });
      }

      const PRICE_PER_GRAM = 49.89 / 350;
      const fullPrice = Math.round(w * PRICE_PER_GRAM * 100) / 100;
      const pixPrice = Math.round(fullPrice * 0.7 * 100) / 100;
      const amountInCents = Math.round(pixPrice * 100);

      const transactionRes = await umbrellaFetch("/user/transactions", {
        method: "POST",
        body: JSON.stringify({
          amount: amountInCents,
          currency: "BRL",
          paymentMethod: "PIX",
          installments: 1,
          customer: {
            name: customerName,
            email: "cliente@cacaudipasqua.com.br",
            document: {
              number: customerCpf.replace(/\D/g, "").replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4"),
              type: "CPF",
            },
            phone: customerPhone,
            address: {
              street: customerAddress,
              streetNumber: "0",
              complement: "",
              zipCode: "95670-000",
              neighborhood: "Centro",
              city: "Gramado",
              state: "RS",
              country: "BR",
            },
          },
          items: [
            {
              title: `Ovo de Páscoa ${chocolate} ${w}g - ${filling}`,
              unitPrice: amountInCents,
              quantity: 1,
              tangible: true,
            },
          ],
          pix: {
            expiresInDays: 1,
          },
          traceable: true,
        }),
      });

      console.log("Umbrella transaction response:", JSON.stringify(transactionRes, null, 2));

      if (transactionRes.error || transactionRes.statusCode >= 400) {
        console.error("Umbrella transaction error:", transactionRes);
        return res.status(400).json({ message: "Erro ao criar transação PIX", details: transactionRes });
      }

      const txData = transactionRes.data || transactionRes;
      const pixData = txData.pix || txData.payment?.pix || {};
      const qrCodeStr = pixData.qrCode || txData.qrCode || "";
      const pixCodeStr = pixData.payload || pixData.qrCodeText || txData.pixCopiaECola || qrCodeStr;

      res.json({
        success: true,
        paymentId: txData.id,
        qrCode: qrCodeStr,
        pixCode: pixCodeStr,
        status: txData.status,
        amount: pixPrice,
      });
    } catch (e: any) {
      console.error("PIX creation error:", e);
      res.status(500).json({ message: "Erro interno ao processar pagamento PIX", error: e.message });
    }
  });

  app.post("/api/generate-toy", upload.single("photo"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, message: "Nenhuma foto enviada" });
      }

      const base64Image = req.file.buffer.toString("base64");
      const dataUrl = `data:${req.file.mimetype};base64,${base64Image}`;

      const openai = getOpenAI();
      const visionResponse = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Descreva detalhadamente a pessoa nesta foto: cor do cabelo, tom de pele, características faciais, roupas, acessórios e qualquer detalhe visual relevante. Seja específico e detalhado.",
              },
              {
                type: "image_url",
                image_url: { url: dataUrl },
              },
            ],
          },
        ],
        max_tokens: 500,
      });

      const description = visionResponse.choices[0]?.message?.content || "pessoa genérica";

      const imageResponse = await openai.images.generate({
        model: "dall-e-3",
        prompt: `Um brinquedo miniatura estilo boneco fofo chibi 3D ultra realista, feito de resina pintada à mão, com fundo branco limpo. O boneco representa: ${description}. Estilo kawaii, proporções cabeçudas, acabamento profissional de colecionador, iluminação de estúdio, renderização 3D hiper-realista.`,
        n: 1,
        size: "1024x1024",
        quality: "standard",
      });

      const imageUrl = imageResponse.data[0]?.url;
      if (!imageUrl) {
        return res.status(500).json({ success: false, message: "Falha ao gerar imagem" });
      }

      res.json({ success: true, imageUrl });
    } catch (e: any) {
      console.error("Generate toy error:", e);
      res.status(500).json({ success: false, message: "Erro ao gerar boneco", error: e.message });
    }
  });

  app.post("/api/generate-egg", async (req, res) => {
    try {
      const { chocolate, filling, weight } = req.body;

      if (!chocolate || !filling || !weight) {
        return res.status(400).json({ success: false, message: "Dados obrigatórios faltando" });
      }

      const openai = getOpenAI();
      const imageResponse = await openai.images.generate({
        model: "dall-e-3",
        prompt: `Um ovo de Páscoa de chocolate ${chocolate} de ${weight}g com recheio de ${filling}, cortado ao meio mostrando o recheio cremoso, ultra realista, fotografia profissional de produto, fundo branco limpo, iluminação de estúdio, acabamento premium artesanal suíço, decorado com detalhes elegantes.`,
        n: 1,
        size: "1024x1024",
        quality: "standard",
      });

      const imageUrl = imageResponse.data[0]?.url;
      if (!imageUrl) {
        return res.status(500).json({ success: false, message: "Falha ao gerar imagem" });
      }

      res.json({ success: true, imageUrl });
    } catch (e: any) {
      console.error("Generate egg error:", e);
      res.status(500).json({ success: false, message: "Erro ao gerar ovo de Páscoa", error: e.message });
    }
  });

  return httpServer;
}
