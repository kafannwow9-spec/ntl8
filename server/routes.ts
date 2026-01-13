import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { startBot } from "./bot";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // API Routes
  app.get(api.warnings.list.path, async (req, res) => {
    const warnings = await storage.getWarnings();
    res.json(warnings);
  });

  app.get(api.stats.get.path, async (req, res) => {
    const stats = await storage.getStats();
    // Simple check if bot process is running (in a real app we'd check the client status)
    const botStatus = process.env.DISCORD_TOKEN ? "online" : "offline";
    res.json({ ...stats, botStatus });
  });

  // Start the Discord Bot
  if (process.env.DISCORD_TOKEN) {
    try {
      await startBot();
      console.log("Discord bot started successfully.");
    } catch (error) {
      console.error("Failed to start Discord bot:", error);
    }
  } else {
    console.warn("DISCORD_TOKEN not found. Bot will not start.");
  }

  return httpServer;
}
