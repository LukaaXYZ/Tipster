import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Shield, Mail, Loader2, TrendingUp as LogoIcon, ChevronDown } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isAlreadyJoined, setIsAlreadyJoined] = useState(false);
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
      <header className="fixed top-0 left-0 right-0 z-50 bg-white">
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
                onClick={() => scrollToSection("get-started")}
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
      <section id="get-started" className="relative min-h-screen flex items-center bg-white pt-16 scroll-mt-20">
        <div className="container mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            {/* Left Column - Content */}
            <div className="space-y-8">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight" data-testid="text-hero-title">
                Never Pay for a Losing Bet Slip Again
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground" data-testid="text-hero-subtitle">
                Buy expert predictions with auto-refund on losses, or earn by sharing your winning tips.
              </p>

              {/* Email Form */}
              <div className="space-y-3">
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
                  <p className="text-sm text-primary" data-testid="text-confirmation-message">
                    {isAlreadyJoined 
                      ? "You've already joined the waitlist. We'll be in touch soon!" 
                      : "Thank you, we'll be in touch soon!"}
                  </p>
                )}
              </div>
            </div>

            {/* Right Column - Device Mockups */}
            <div className="hidden lg:flex justify-center items-center relative" data-testid="device-mockups">
              <div className="relative w-full max-w-2xl">
                {/* Laptop Frame */}
                <div className="relative bg-gray-800 rounded-t-xl p-2 shadow-2xl">
                  {/* Screen */}
                  <div className="bg-white rounded-lg overflow-hidden aspect-[16/10]">
                    {/* Mini version of the landing page */}
                    <div className="w-full h-full bg-white p-4 text-xs overflow-hidden">
                      {/* Mini Header */}
                      <div className="flex items-center justify-between mb-8 pb-2">
                        <div className="flex items-center gap-1">
                          <div className="h-4 w-4 rounded bg-primary"></div>
                          <span className="font-bold text-xs">Tipster</span>
                        </div>
                        <div className="flex gap-3 text-[10px]">
                          <span>Why use Tipster</span>
                          <span>Start generating</span>
                          <span>FAQ</span>
                        </div>
                      </div>
                      
                      {/* Mini Hero */}
                      <div className="space-y-3 mb-6">
                        <h2 className="font-bold text-sm leading-tight">Never Pay for a Losing Bet Slip Again</h2>
                        <p className="text-[10px] text-muted-foreground">Buy expert predictions with auto-refund on losses</p>
                        <div className="flex gap-1">
                          <div className="flex-1 h-5 bg-gray-100 rounded-full"></div>
                          <div className="h-5 w-16 bg-primary rounded-full"></div>
                        </div>
                      </div>
                      
                      {/* Mini Value Props */}
                      <div className="space-y-3">
                        <div className="grid grid-cols-3 gap-2">
                          {[...Array(9)].map((_, i) => (
                            <div key={i} className="h-8 rounded bg-primary/10"></div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-gray-900 rounded-b-lg"></div>
                </div>
                {/* Laptop Base */}
                <div className="relative h-2 bg-gray-200 rounded-b-xl mx-auto" style={{ width: '120%' }}></div>
                <div className="h-1 bg-gray-300 rounded-b-lg mx-auto" style={{ width: '90%' }}></div>
                
                {/* Mobile Phone Mockup - Overlapping */}
                <div className="absolute -bottom-8 -right-8 z-10" data-testid="phone-mockup">
                  <div className="relative w-32 bg-gray-900 rounded-3xl p-1.5 shadow-2xl">
                    {/* Phone Screen */}
                    <div className="bg-white rounded-2xl overflow-hidden" style={{ aspectRatio: '9/19.5' }}>
                      <div className="w-full h-full bg-white p-2 text-[6px] overflow-hidden">
                        {/* Mobile Header */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-0.5">
                            <div className="h-2 w-2 rounded bg-primary"></div>
                            <span className="font-bold text-[7px]">Tipster</span>
                          </div>
                        </div>
                        
                        {/* Mobile Hero */}
                        <div className="space-y-1.5 mb-3">
                          <h3 className="font-bold text-[8px] leading-tight">Never Pay for a Losing Bet Slip</h3>
                          <p className="text-[6px] text-muted-foreground">Auto-refund on losses</p>
                          <div className="flex gap-0.5">
                            <div className="flex-1 h-3 bg-gray-100 rounded-full"></div>
                            <div className="h-3 w-8 bg-primary rounded-full"></div>
                          </div>
                        </div>
                        
                        {/* Mobile Grid */}
                        <div className="grid grid-cols-3 gap-1">
                          {[...Array(9)].map((_, i) => (
                            <div key={i} className="h-4 rounded bg-primary/10"></div>
                          ))}
                        </div>
                      </div>
                    </div>
                    {/* Phone Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-3 bg-gray-900 rounded-b-xl flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-gray-800"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-why-tipster-title">
              Why use Tipster
            </h2>
          </div>

          {/* Pay Only on Wins */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-value-prop-1-title">
                Pay only for winning tips. No risk.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-value-prop-1-description">
                With Tipster, you get automatically refunded on losing tips. No separate sign-up required. More features coming soon.
              </p>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative w-full max-w-md aspect-square">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-3 gap-4">
                    {[...Array(9)].map((_, i) => (
                      <div 
                        key={i}
                        className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center animate-pulse"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      >
                        <Shield className="h-8 w-8 text-primary" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Earn from Tips */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-value-prop-2-title">
                Earn from your winning predictions
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-value-prop-2-description">
                Receive up to 80% of tip sales when your predictions win. Build your reputation and monetize your betting expertise.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="text-center animate-pulse" data-testid="card-earnings-display">
                <div className="text-8xl md:text-9xl font-bold text-foreground mb-4" data-testid="text-earnings-percentage">
                  80%
                </div>
                <p className="text-lg text-muted-foreground" data-testid="text-earnings-label">Tipster earnings</p>
              </div>
            </div>
          </div>

          {/* Transparent Rankings */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-value-prop-3-title">
                Transparent, performance-based rankings
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-value-prop-3-description">
                Your ranking automatically updates based on your win rate and total successful tips. The best tipsters rise to the top.
              </p>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
              <div className="space-y-4 w-full max-w-md">
                {[
                  { rank: 1, winRate: 78, total: 156 },
                  { rank: 2, winRate: 75, total: 203 },
                  { rank: 3, winRate: 72, total: 189 }
                ].map((item) => (
                  <div 
                    key={item.rank}
                    className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover-elevate transition-all duration-300 hover:scale-105"
                    data-testid={`card-leaderboard-rank-${item.rank}`}
                  >
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold" data-testid={`text-rank-${item.rank}`}>
                      #{item.rank}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold" data-testid={`text-tipster-name-${item.rank}`}>Top Tipster {item.rank}</div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-total-tips-${item.rank}`}>{item.total} tips</div>
                    </div>
                    <div className="text-2xl font-bold text-primary" data-testid={`text-winrate-${item.rank}`}>
                      {item.winRate}%
                    </div>
                  </div>
                ))}
              </div>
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
