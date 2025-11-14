import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Shield, Mail, Loader2, TrendingUp as LogoIcon, ChevronDown, Activity, Upload, Users, DollarSign } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isAlreadyJoined, setIsAlreadyJoined] = useState(false);
  const [odds, setOdds] = useState([
    { team: "Team A", odds: 2.5 },
    { team: "Draw", odds: 3.2 },
    { team: "Team B", odds: 1.8 }
  ]);
  const [oddsChanged, setOddsChanged] = useState([false, false, false]);
  const { toast } = useToast();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * 3);
      setOdds(prev => prev.map((item, i) => {
        if (i === randomIndex) {
          const increase = (Math.random() * 0.3 + 0.1).toFixed(1);
          return { ...item, odds: parseFloat((item.odds + parseFloat(increase)).toFixed(1)) };
        }
        return item;
      }));
      
      setOddsChanged(prev => prev.map((_, i) => i === randomIndex));
      setTimeout(() => setOddsChanged([false, false, false]), 500);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const joinWaitlistMutation = useMutation({
    mutationFn: async (emailAddress: string) => {
      const response = await apiRequest("POST", "/api/waitlist", { email: emailAddress });
      return await response.json();
    },
    onSuccess: (data: any) => {
      if (data.alreadyRegistered) {
        setIsAlreadyJoined(true);
        setShowConfirmation(true);
      } else {
        setIsAlreadyJoined(false);
        setShowConfirmation(true);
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
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border/40">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            {/* Logo/Name */}
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                <LogoIcon className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold" data-testid="text-logo">Tipster</span>
            </div>

            {/* Navigation Links */}
            <nav className="flex items-center gap-8">
              <button 
                onClick={() => scrollToSection("why-tipster")}
                className="text-base font-medium text-foreground hover:text-foreground/80 transition-colors"
                data-testid="button-nav-why"
              >
                Why use Tipster
              </button>
              <button 
                onClick={() => scrollToSection("start-generating")}
                className="text-base font-medium text-foreground hover:text-foreground/80 transition-colors"
                data-testid="button-nav-start"
              >
                Start generating with Tipster
              </button>
              <button 
                onClick={() => scrollToSection("faq")}
                className="text-base font-medium text-foreground hover:text-foreground/80 transition-colors"
                data-testid="button-nav-faq"
              >
                FAQ
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="get-started" className="relative min-h-screen flex items-center justify-center bg-white pt-16 scroll-mt-20">
        <div className="container mx-auto px-4 py-20 text-center space-y-8 max-w-4xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight" data-testid="text-hero-title">
            Never Pay for a Losing Bet Slip Again
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            Buy expert predictions with auto-refund on losses, or earn by sharing your winning tips.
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
            
            {showConfirmation && (
              <p className="text-sm text-primary text-center" data-testid="text-confirmation-message">
                {isAlreadyJoined 
                  ? "You've already joined the waitlist. We'll be in touch soon!" 
                  : "Thank you, we'll be in touch soon!"}
              </p>
            )}
          </div>
          
          {/* Bouncing Arrow */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <button
              onClick={() => {
                const whySection = document.getElementById('why-tipster');
                whySection?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="p-2 rounded-full hover-elevate active-elevate-2 transition-all"
              data-testid="button-scroll-down"
              aria-label="Scroll to next section"
            >
              <ChevronDown className="h-6 w-6 text-muted-foreground animate-bounce" />
            </button>
          </div>
        </div>
      </section>

      {/* Value Propositions Section */}
      <section id="why-tipster" className="py-32 bg-white scroll-mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-why-tipster-title">
              Why use Tipster
            </h2>
          </div>

          {/* Three Value Props Side by Side */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Only Pay if it Wins */}
            <div className="text-center space-y-4">
              <div className="flex justify-center items-center mb-6 h-44">
                <div className="grid grid-cols-3 gap-2">
                  {[...Array(9)].map((_, i) => (
                    <div 
                      key={i}
                      className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center animate-pulse"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    >
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                  ))}
                </div>
              </div>
              <h3 className="text-xl font-bold" data-testid="text-value-prop-1-title">
                Only Pay if it Wins
              </h3>
              <p className="text-base text-muted-foreground" data-testid="text-value-prop-1-description">
                Get automatically refunded on losing tips. Zero risk for buyers.
              </p>
            </div>

            {/* Real-time Odds */}
            <div className="text-center space-y-4">
              <div className="flex justify-center items-center mb-6 h-44 overflow-visible">
                <div className="space-y-2" data-testid="card-odds-display">
                  {odds.map((item, i) => (
                    <div 
                      key={i}
                      className="flex items-center justify-between gap-4 px-4 py-2 rounded-lg bg-primary/10 min-w-[200px]"
                    >
                      <span className="text-sm font-medium text-foreground/80">{item.team}</span>
                      <span 
                        className={`text-lg font-bold text-primary transition-transform duration-500 ${
                          oddsChanged[i] ? 'scale-125' : 'scale-100'
                        }`}
                      >
                        {item.odds.toFixed(1)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <h3 className="text-xl font-bold" data-testid="text-value-prop-2-title">
                Real-time Odds
              </h3>
              <p className="text-base text-muted-foreground" data-testid="text-value-prop-2-description">
                Access live market data and up-to-date betting information.
              </p>
            </div>

            {/* Transparent Rankings */}
            <div className="text-center space-y-4">
              <div className="flex justify-center items-center mb-6 h-44">
                <div className="space-y-2 w-full max-w-xs">
                  {[
                    { rank: 1, winRate: 78 },
                    { rank: 2, winRate: 75 },
                    { rank: 3, winRate: 72 }
                  ].map((item) => (
                    <div 
                      key={item.rank}
                      className="flex items-center gap-3 p-2 rounded-lg bg-muted/30 hover-elevate transition-all duration-300"
                      data-testid={`card-leaderboard-rank-${item.rank}`}
                    >
                      <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold" data-testid={`text-rank-${item.rank}`}>
                        #{item.rank}
                      </div>
                      <div className="flex-1 text-left">
                        <div className="text-sm font-semibold" data-testid={`text-tipster-name-${item.rank}`}>Tipster {item.rank}</div>
                      </div>
                      <div className="text-lg font-bold text-primary" data-testid={`text-winrate-${item.rank}`}>
                        {item.winRate}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <h3 className="text-xl font-bold" data-testid="text-value-prop-3-title">
                Performance Rankings
              </h3>
              <p className="text-base text-muted-foreground" data-testid="text-value-prop-3-description">
                Your ranking automatically updates based on your win rate and total successful tips.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Start Generating Section */}
      <section id="start-generating" className="py-32 bg-white scroll-mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-start-generating-title">
              Start generating with Tipster
            </h2>
          </div>

          {/* Three Steps Side by Side */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1: Share Your Tips */}
            <div className="text-center space-y-4">
              <div className="flex justify-center items-center mb-6 h-44">
                <div className="relative">
                  <div className="h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center">
                    <Upload className="h-16 w-16 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                    1
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold" data-testid="text-step-1-title">
                Share Your Tips
              </h3>
              <p className="text-base text-muted-foreground" data-testid="text-step-1-description">
                Upload your betting predictions and start selling. It's that simple.
              </p>
            </div>

            {/* Step 2: Build Your Following */}
            <div className="text-center space-y-4">
              <div className="flex justify-center items-center mb-6 h-44">
                <div className="relative">
                  <div className="h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-16 w-16 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                    2
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold" data-testid="text-step-2-title">
                Build Your Following
              </h3>
              <p className="text-base text-muted-foreground" data-testid="text-step-2-description">
                Grow your reputation with winning tips and climb the leaderboard.
              </p>
            </div>

            {/* Step 3: Earn Money */}
            <div className="text-center space-y-4">
              <div className="flex justify-center items-center mb-6 h-44">
                <div className="relative">
                  <div className="h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center">
                    <DollarSign className="h-16 w-16 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                    3
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold" data-testid="text-step-3-title">
                Earn Money
              </h3>
              <p className="text-base text-muted-foreground" data-testid="text-step-3-description">
                Get paid up to 80% when your tips win. The more you win, the more you earn.
              </p>
            </div>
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
