import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { referralSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/referrals", async (req, res) => {
    const parsed = referralSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid referral data", details: parsed.error.flatten() });
    }
    const referral = await storage.createReferral(parsed.data);
    return res.status(201).json(referral);
  });

  app.get("/api/referrals", async (_req, res) => {
    const referrals = await storage.getReferrals();
    return res.json(referrals);
  });

  return httpServer;
}
