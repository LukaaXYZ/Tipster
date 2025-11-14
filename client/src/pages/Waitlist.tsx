import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Shield, DollarSign, TrendingUp, Trophy, Mail, CheckCircle2, Loader2, TrendingUp as LogoIcon } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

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

  const features = [
    {
      icon: Shield,
      title: "Only Pay if it Wins",
      description: "Get automatically refunded on losing tips. Zero risk for buyers.",
    },
    {
      icon: DollarSign,
      title: "Earn from Your Tips",
      description: "Share your winning predictions and earn money from successful tips.",
    },
    {
      icon: TrendingUp,
      title: "Real-time Odds",
      description: "Access live market data and up-to-date betting information.",
    },
    {
      icon: Trophy,
      title: "Top Tipsters Leaderboard",
      description: "Compete with the best and build your reputation as a tipster.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border/40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo/Name */}
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <LogoIcon className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold" data-testid="text-logo">Tipster</span>
            </div>

            {/* Navigation Buttons */}
            <nav className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection("why-tipster")}
                data-testid="button-nav-why"
              >
                Why use Tipster
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection("get-started")}
                data-testid="button-nav-start"
              >
                Start generating with Tipster
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection("faq")}
                data-testid="button-nav-faq"
              >
                FAQ
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="get-started" className="relative min-h-screen flex items-center justify-center bg-white pt-16 scroll-mt-20">
        <div className="container mx-auto px-4 py-20 text-center space-y-8 max-w-4xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight" data-testid="text-hero-title">
            Risk-free betting tips, <span className="italic">at last.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            The platform should make betting tips simple, not more complicated. 
            Tipster is the marketplace for betting tips. Only pay for winning tips.
          </p>

          {/* Email Form */}
          <div className="max-w-md mx-auto space-y-3">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white border-border/60 rounded-full px-4"
                disabled={joinWaitlistMutation.isPending}
                data-testid="input-email"
                required
              />
              <Button 
                type="submit" 
                disabled={joinWaitlistMutation.isPending}
                className="rounded-full px-6"
                data-testid="button-join-waitlist"
              >
                {joinWaitlistMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Joining...
                  </>
                ) : (
                  "Get early access"
                )}
              </Button>
            </form>
            
            <p className="text-sm text-muted-foreground text-center">
              Thank you, we'll be in touch soon!
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="why-tipster" className="py-20 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-features-title">
              Why Join Our Platform?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-features-subtitle">
              Experience betting tips like never before with our innovative risk-free approach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((feature, idx) => (
              <Card key={idx} data-testid={`card-feature-${idx}`}>
                <CardContent className="p-6 space-y-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2" data-testid={`text-feature-title-${idx}`}>{feature.title}</h3>
                    <p className="text-sm text-muted-foreground" data-testid={`text-feature-description-${idx}`}>{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white border-t border-border/40">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold" data-testid="text-cta-title">
              Ready to Transform Your Betting Experience?
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-cta-subtitle">
              Join thousands of smart bettors waiting for launch. Get exclusive early access and special perks.
            </p>
            
            <Card className="max-w-md mx-auto">
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10"
                        disabled={joinWaitlistMutation.isPending}
                        data-testid="input-email-bottom"
                        required
                      />
                    </div>
                    <Button 
                      type="submit" 
                      disabled={joinWaitlistMutation.isPending}
                      data-testid="button-join-waitlist-bottom"
                    >
                      {joinWaitlistMutation.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Joining...
                        </>
                      ) : (
                        "Join Waitlist"
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white border-t border-border/40 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-faq-title">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-faq-subtitle">
              Everything you need to know about Tipster
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <p className="text-center text-muted-foreground">FAQ content coming soon...</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/40 bg-white">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Betting Tips Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
