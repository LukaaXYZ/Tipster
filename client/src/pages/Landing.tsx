import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { TrendingUp, Shield, DollarSign, Trophy, ArrowRight, CheckCircle2, Star } from "lucide-react";
import heroImage from "@assets/generated_images/Sports_betting_hero_background_9a1207b7.png";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Landing() {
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

  const steps = [
    { number: 1, title: "Create a Slip", description: "Build your betting slip with predictions" },
    { number: 2, title: "Buy a Slip", description: "Browse and purchase tips from top tipsters" },
    { number: 3, title: "Win or Refund", description: "Only pay when the tip wins" },
  ];

  const topTipsters = [
    { username: "BetMaster", winRate: 72, earnings: "$12,450", rating: 4.9 },
    { username: "ProPredictor", winRate: 68, earnings: "$10,230", rating: 4.8 },
    { username: "OddsGuru", winRate: 65, earnings: "$8,920", rating: 4.7 },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-background" />
        
        <div className="relative container mx-auto px-4 py-20 text-center space-y-8">
          <Badge className="mx-auto bg-primary/20 text-primary-foreground border-primary/30">
            Risk-Free Betting Tips
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-4xl mx-auto leading-tight" data-testid="text-hero-title">
            Never Pay for a Losing Bet Slip Again
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            The marketplace where you only pay for winning tips. Buy expert predictions or earn by sharing yours.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/explore">
              <Button size="lg" className="text-lg px-8" data-testid="button-get-started">
                Marketplace
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/leaderboard">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-background/10 backdrop-blur border-white/30 text-white hover:bg-background/20"
                data-testid="button-view-leaderboard"
              >
                View Leaderboard
              </Button>
            </Link>
          </div>
          
          <div className="flex flex-wrap gap-8 justify-center pt-8 text-white">
            <div>
              <p className="text-3xl font-bold">10,000+</p>
              <p className="text-sm text-white/80">Successful Slips</p>
            </div>
            <div>
              <p className="text-3xl font-bold">$250K+</p>
              <p className="text-sm text-white/80">Total Payouts</p>
            </div>
            <div>
              <p className="text-3xl font-bold">500+</p>
              <p className="text-sm text-white/80">Active Tipsters</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Get started in three simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step) => (
              <Card key={step.number} className="text-center hover-elevate">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Key Features</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need for successful betting
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <Card key={idx} className="hover-elevate">
                <CardContent className="p-6">
                  <div className="rounded-lg bg-primary/10 p-3 w-fit mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Top Tipsters</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Join our community of successful tipsters
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {topTipsters.map((tipster, idx) => (
              <Card key={idx} className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold mx-auto mb-4 text-primary">
                    #{idx + 1}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{tipster.username}</h3>
                  <div className="flex items-center justify-center gap-1 text-yellow-500 mb-3">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-foreground font-medium">{tipster.rating}</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Win Rate:</span>
                      <span className="font-semibold">{tipster.winRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Earnings:</span>
                      <span className="font-semibold text-green-600">{tipster.earnings}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link href="/leaderboard">
              <Button variant="outline" size="lg" data-testid="button-view-full-leaderboard">
                View Full Leaderboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Winning?
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Join thousands of users who are making smarter bets with Tipster
          </p>
          <Link href="/explore">
            <Button size="lg" variant="secondary" className="text-lg px-8" data-testid="button-explore-cta">
              Explore Bet Slips
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
