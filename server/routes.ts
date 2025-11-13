import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistSchema } from "@shared/schema";
import { Resend } from "resend";

// Initialize Resend (will be undefined if API key not set)
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

async function sendWaitlistEmail(email: string): Promise<void> {
  if (!resend) {
    console.log("Resend not configured - skipping email to:", email);
    return;
  }

  try {
    await resend.emails.send({
      from: "Tipster <onboarding@resend.dev>", // Update this to your verified domain later
      to: email,
      subject: "Welcome to Tipster - You're on the Waitlist!",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px 20px; text-align: center; border-radius: 8px; margin-bottom: 30px; }
              .header h1 { margin: 0; font-size: 32px; }
              .content { background: #f9fafb; padding: 30px; border-radius: 8px; margin-bottom: 20px; }
              .feature { background: white; padding: 20px; margin: 15px 0; border-radius: 6px; border-left: 4px solid #667eea; }
              .feature h3 { margin: 0 0 10px 0; color: #667eea; }
              .feature p { margin: 0; color: #666; }
              .cta { text-align: center; padding: 20px; }
              .footer { text-align: center; color: #999; font-size: 14px; margin-top: 30px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>Welcome to Tipster</h1>
              <p style="margin: 10px 0 0 0; font-size: 18px;">You're on the waitlist!</p>
            </div>
            
            <div class="content">
              <p>Thanks for joining our exclusive waitlist! You're among the first to experience the future of risk-free betting tips.</p>
              
              <div class="feature">
                <h3>Only Pay if it Wins</h3>
                <p>Revolutionary pay-on-win model - automatic refunds on losing bets. Zero risk for buyers.</p>
              </div>
              
              <div class="feature">
                <h3>Earn from Your Tips</h3>
                <p>Share your betting expertise and earn money when your predictions win. Turn knowledge into income.</p>
              </div>
              
              <div class="feature">
                <h3>Real-time Odds</h3>
                <p>Live odds integration ensures you always see current betting lines and maximize value.</p>
              </div>
              
              <div class="feature">
                <h3>Leaderboard Rankings</h3>
                <p>Track top tipsters by win rate and earnings. Follow the best performers and build your reputation.</p>
              </div>
            </div>
            
            <div class="cta">
              <p style="font-size: 16px; color: #666;">We'll notify you as soon as we launch. Stay tuned!</p>
            </div>
            
            <div class="footer">
              <p>You're receiving this because you signed up for the Tipster waitlist.</p>
              <p>Questions? Just reply to this email.</p>
            </div>
          </body>
        </html>
      `
    });
    console.log("Waitlist confirmation email sent to:", email);
  } catch (error) {
    // Don't fail the registration if email fails - just log it
    console.error("Failed to send waitlist email:", error);
  }
}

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

      // Send confirmation email (non-blocking)
      sendWaitlistEmail(email).catch(err => 
        console.error("Email send failed:", err)
      );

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
