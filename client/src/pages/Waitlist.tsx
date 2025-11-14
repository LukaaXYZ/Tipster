import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { Shield, DollarSign, TrendingUp, Trophy, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const joinWaitlistMutation = useMutation({
    mutationFn: async (emailAddress: string) => {
      const response = await apiRequest("POST", "/api/waitlist", { email: emailAddress });
      return await response.json();
    },
    onSuccess: (data: any) => {
      if (data.alreadyRegistered) {
        toast({
          title: "Already Registered",
          description: "You're already on our waitlist. We'll notify you when we launch!",
        });
      } else {
        toast({
          title: "Welcome to the Waitlist",
          description: "Check your email for confirmation. You'll be first to know when we launch!",
        });
      }
      setEmail("");
      queryClient.invalidateQueries({ queryKey: ["/api/waitlist"] });
    },
    onError: () => {
      toast({
        title: "Oops! Something went wrong",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    joinWaitlistMutation.mutate(email);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center py-20">
        <div className="container mx-auto px-4 text-center space-y-8 max-w-4xl">
          <Badge className="mx-auto" variant="secondary" data-testid="badge-coming-soon">
            Coming Soon
          </Badge>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight" data-testid="text-hero-title">
            Never pay for a losing tip again
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
            The betting tips marketplace that only charges you when tips win. Buy expert predictions with confidence, or earn by sharing your own winning strategies.
          </p>

          {/* Clean Email Form - Charm Style */}
          <div className="max-w-md mx-auto pt-4">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 text-base"
                disabled={joinWaitlistMutation.isPending}
                data-testid="input-email"
                required
              />
              <Button 
                type="submit" 
                size="lg"
                className="h-12 px-8"
                disabled={joinWaitlistMutation.isPending}
                data-testid="button-join-waitlist"
              >
                {joinWaitlistMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Joining...
                  </>
                ) : (
                  <>
                    Get early access
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
            <p className="text-sm text-muted-foreground mt-3">
              Join the waitlist. No spam, ever.
            </p>
          </div>
        </div>
      </section>

      {/* Value Propositions - Enhanced with Stats */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-24">
            {/* Only Pay if it Wins */}
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">
                100% risk-free guarantee
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Get automatically refunded if a bet slip loses. You only pay when tips win. No exceptions.
              </p>
              <div className="flex items-center justify-center gap-2 pt-4">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-lg font-medium">Instant refunds on losses</span>
              </div>
            </div>

            {/* Earn from Your Tips */}
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">
                Turn your expertise into income
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Share your winning predictions and earn money every time someone purchases your tips. Build your reputation as a top tipster.
              </p>
              <div className="pt-2">
                <p className="text-3xl font-bold text-primary">Earn unlimited</p>
                <p className="text-sm text-muted-foreground mt-1">Top tipsters make thousands monthly</p>
              </div>
            </div>

            {/* Leaderboard */}
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">
                Compete with the best
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Track your performance on our live leaderboard. Build credibility with transparent win rates and verified track records.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Analogy Section - Like Charm's Email Example */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center">
              Imagine if you paid for predictions that didn't win
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Traditional betting tip services charge you upfront, whether the tips win or lose. You take all the risk while they get paid either way. That's like paying for a meal before tasting it, with no refunds if it's terrible.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Tipster flips this model. Tipsters only earn when their predictions actually win. You get refunded on losses. This aligns everyone's incentives: tipsters are motivated to share only their best predictions, and you never waste money on losing tips.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                It's betting advice the way it should be: performance-based, transparent, and completely risk-free for buyers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-center text-muted-foreground text-lg mb-12">
              Everything you need to know about Tipster
            </p>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline" data-testid="button-faq-guarantee">
                  How does the risk-free guarantee work?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  When you purchase a bet slip, your payment is held in escrow. If any bet on the slip loses, you're automatically refunded to your wallet within minutes. You only pay when the entire slip wins. It's completely automatic—no claims or hassles required.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline" data-testid="button-faq-earnings">
                  How do tipsters earn money?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Tipsters set a price for their bet slips (typically ₾5-₾20). When someone purchases their slip and all bets win, the tipster receives their full payment. The better your track record and win rate, the more people will buy your tips. Top tipsters build recurring income by consistently providing winning predictions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline" data-testid="button-faq-security">
                  Is my payment information secure?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Absolutely. We use industry-standard encryption and partner with trusted payment processors. Your payment details are never stored on our servers. All transactions are processed securely through established payment gateways that comply with international security standards.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline" data-testid="button-faq-launch">
                  When will the platform launch?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  We're currently in private beta and plan to launch publicly in Q1 2025. Waitlist members will get early access before the general public, along with exclusive perks like discounted slip prices and priority tipster verification.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline" data-testid="button-faq-ranking">
                  How are tipsters ranked on the leaderboard?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Tipsters are ranked by a combination of win rate, average odds, and total successful slips. We track every prediction transparently, so buyers can see verified performance history. You can filter by sport, time period, and other metrics to find tipsters that match your betting style.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="border rounded-lg px-6 bg-background">
                <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline" data-testid="button-faq-fees">
                  Are there any fees?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  For buyers, the price you see is the price you pay—no hidden fees. For tipsters, we take a small commission (15%) only on winning slips. This keeps our incentives aligned: we only succeed when tipsters succeed.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to bet smarter?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands on the waitlist for the future of betting tips.
            </p>
            
            <div className="max-w-md mx-auto pt-4">
              <form onSubmit={handleSubmit} className="flex gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 text-base"
                  disabled={joinWaitlistMutation.isPending}
                  data-testid="input-email-bottom"
                  required
                />
                <Button 
                  type="submit" 
                  size="lg"
                  className="h-12 px-8"
                  disabled={joinWaitlistMutation.isPending}
                  data-testid="button-join-waitlist-bottom"
                >
                  {joinWaitlistMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Joining...
                    </>
                  ) : (
                    <>
                      Get early access
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t bg-card">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Tipster. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
