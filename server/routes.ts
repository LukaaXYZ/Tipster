import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Waitlist registration endpoint
  app.post("/api/waitlist", async (req, res) => {
    try {
      // Validate request body
      const result = insertWaitlistSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid email address",
          details: result.error.issues 
        });
      }

      const { email } = result.data;

      // Check if email already exists
      const existing = await storage.getWaitlistByEmail(email);
      if (existing) {
        return res.status(200).json({ 
          message: "You're already on the waitlist!",
          alreadyRegistered: true,
          joinedAt: existing.joinedAt
        });
      }

      // Add to waitlist
      const waitlistEntry = await storage.addToWaitlist({ email });

      // TODO: Send confirmation email when email service is connected
      // This is where you'll integrate Resend/SendGrid later

      return res.status(201).json({ 
        message: "Successfully joined the waitlist!",
        alreadyRegistered: false,
        email: waitlistEntry.email,
        joinedAt: waitlistEntry.joinedAt
      });

    } catch (error) {
      console.error("Waitlist registration error:", error);
      return res.status(500).json({ 
        error: "Failed to join waitlist. Please try again." 
      });
    }
  });

  // TODO: Admin endpoint to view waitlist - MUST add authentication before enabling
  // Uncomment this only after implementing proper authentication/authorization
  // app.get("/api/waitlist", async (req, res) => {
  //   // TODO: Add authentication check here
  //   // if (!req.user || !req.user.isAdmin) {
  //   //   return res.status(403).json({ error: "Unauthorized" });
  //   // }
  //   try {
  //     const entries = await storage.getAllWaitlist();
  //     return res.json({ 
  //       count: entries.length,
  //       entries 
  //     });
  //   } catch (error) {
  //     console.error("Waitlist fetch error:", error);
  //     return res.status(500).json({ 
  //       error: "Failed to fetch waitlist" 
  //     });
  //   }
  // });

  const httpServer = createServer(app);

  return httpServer;
}
