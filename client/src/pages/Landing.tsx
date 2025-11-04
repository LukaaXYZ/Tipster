import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "wouter";
import { TrendingUp, Shield, DollarSign, Trophy, ArrowRight, CheckCircle2, Star, Plus, ShoppingCart, User } from "lucide-react";
import heroImage from "@assets/generated_images/Sports_betting_hero_background_9a1207b7.png";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BetSlip } from "@/components/BetSlipCard";
import SportIcon from "@/components/SportIcon";
import { useLanguage } from "@/contexts/LanguageContext";

// Mock bet slips for tipsters
const mockBetSlips: BetSlip[] = [
  {
    id: "bm1",
    title: "Lakers & Chiefs Parlay Win",
    sports: ["basketball", "football"],
    odds: 5.2,
    price: 10,
    potentialPayout: 52,
    creator: { username: "BetMaster", winRate: 72, rating: 4.9 },
    legsCount: 2,
  },
  {
    id: "bm2",
    title: "Premier League Treble",
    sports: ["soccer"],
    odds: 7.5,
    price: 15,
    potentialPayout: 112,
    creator: { username: "BetMaster", winRate: 72, rating: 4.9 },
    legsCount: 3,
  },
  {
    id: "bm3",
    title: "NHL Multi-Game Parlay",
    sports: ["hockey"],
    odds: 6.8,
    price: 12,
    potentialPayout: 81,
    creator: { username: "BetMaster", winRate: 72, rating: 4.9 },
    legsCount: 4,
  },
  {
    id: "pp1",
    title: "NBA Total Points Over",
    sports: ["basketball"],
    odds: 3.1,
    price: 8,
    potentialPayout: 25,
    creator: { username: "ProPredictor", winRate: 68, rating: 4.8 },
    legsCount: 2,
  },
  {
    id: "pp2",
    title: "NFL Sunday Special",
    sports: ["football"],
    odds: 8.4,
    price: 18,
    potentialPayout: 151,
    creator: { username: "ProPredictor", winRate: 68, rating: 4.8 },
    legsCount: 4,
  },
  {
    id: "og1",
    title: "Multi-Sport Weekend",
    sports: ["football", "basketball", "soccer"],
    odds: 12.5,
    price: 20,
    potentialPayout: 250,
    creator: { username: "OddsGuru", winRate: 65, rating: 4.7 },
    legsCount: 5,
  },
  {
    id: "og2",
    title: "Champions League Picks",
    sports: ["soccer"],
    odds: 9.2,
    price: 16,
    potentialPayout: 147,
    creator: { username: "OddsGuru", winRate: 65, rating: 4.7 },
    legsCount: 3,
  },
];

function CompactSlipCard({ slip }: { slip: BetSlip }) {
  const getSportLabel = (sports: string[]) => {
    const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
    if (sports.length === 1) {
      return capitalize(sports[0]);
    }
    const counts: { [key: string]: number } = {};
    sports.forEach(sport => {
      counts[sport] = (counts[sport] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([sport, count]) => count > 1 ? `${capitalize(sport)} (${count})` : capitalize(sport))
      .join(", ");
  };

  return (
    <Card 
      className="hover-elevate border-orange-500/50 h-full flex flex-col"
      data-testid={`card-slip-${slip.id}`}
    >
      <CardContent className="p-4 flex flex-col flex-1 gap-3">
        {/* Creator Header */}
        <div className="flex items-center gap-2">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="text-sm bg-primary text-primary-foreground">
              {slip.creator.username.slice(0, 1).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate" data-testid={`text-creator-${slip.id}`}>
              {slip.creator.username}
            </p>
          </div>
        </div>

        {/* Dashed Box - Leg Info */}
        <div className="border-2 border-dashed border-muted-foreground/30 rounded-lg p-4 text-center space-y-1 flex-1 flex flex-col justify-center">
          <h3 className="text-lg font-semibold">
            {slip.legsCount} Leg{slip.legsCount !== 1 ? 's' : ''}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {getSportLabel(slip.sports)}
          </p>
          <p className="text-xs italic text-muted-foreground pt-1">
            Purchase to reveal selections
          </p>
        </div>

        {/* Bottom Section - Odds + Button */}
        <div className="space-y-3">
          {/* Combined Odds */}
          <div>
            <p className="text-xs text-muted-foreground mb-1">Combined Odds</p>
            <p className="text-2xl font-bold text-primary" data-testid={`text-odds-${slip.id}`}>
              {slip.odds}x
            </p>
          </div>

          {/* Purchase Button */}
          <Link href={`/slip/${slip.id}`} onClick={(e) => e.stopPropagation()}>
            <Button 
              className="w-full" 
              data-testid={`button-buy-${slip.id}`}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Buy ₾{slip.price}
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Landing() {
  const { t } = useLanguage();
  const [selectedTipster, setSelectedTipster] = useState<typeof topTipsters[0] | null>(null);
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false);

  const getUserBetSlips = (username: string): BetSlip[] => {
    return mockBetSlips.filter(slip => slip.creator.username === username);
  };
  const features = [
    {
      icon: Shield,
      title: t("landing.features.riskFree.title"),
      description: t("landing.features.riskFree.desc"),
    },
    {
      icon: DollarSign,
      title: t("landing.features.easyEarnings.title"),
      description: t("landing.features.easyEarnings.desc"),
    },
    {
      icon: TrendingUp,
      title: t("landing.features.expertTipsters.title"),
      description: t("landing.features.expertTipsters.desc"),
    },
    {
      icon: Trophy,
      title: t("landing.features.instantPayouts.title"),
      description: t("landing.features.instantPayouts.desc"),
    },
  ];

  const topTipsters = [
    { rank: 1, username: "BetMaster", winRate: 72, avgOdds: 4.2, totalSlips: 234, profit: 12450 },
    { rank: 2, username: "ProPredictor", winRate: 68, avgOdds: 5.1, totalSlips: 198, profit: 10230 },
    { rank: 3, username: "OddsGuru", winRate: 65, avgOdds: 6.8, totalSlips: 276, profit: 8920 },
  ];
  
  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return "bg-gradient-to-br from-yellow-400 to-yellow-600";
    if (rank === 2) return "bg-gradient-to-br from-gray-300 to-gray-500";
    if (rank === 3) return "bg-gradient-to-br from-amber-600 to-amber-800";
    return "bg-primary";
  };

  const getRankSuffix = (rank: number) => {
    if (rank === 1) return "st";
    if (rank === 2) return "nd";
    if (rank === 3) return "rd";
    return "th";
  };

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
            {t("landing.features.riskFree.title")}
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-4xl mx-auto leading-tight" data-testid="text-hero-title">
            {t("landing.hero.title")}
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            {t("landing.hero.subtitle")}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/explore">
              <Button size="lg" className="text-lg px-8 w-56" data-testid="button-get-started">
                {t("header.explore")}
                <ShoppingCart className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/create">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 w-56 bg-white/20 backdrop-blur border-white/50 text-white hover:bg-white/30"
                data-testid="button-create-slip"
              >
                {t("header.createSlip")}
                <Plus className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
          
          <div className="flex flex-wrap gap-8 justify-center pt-8 text-white">
            <div>
              <p className="text-3xl font-bold">10,000+</p>
              <p className="text-sm text-white/80">{t("landing.stats.tipsShared")}</p>
            </div>
            <div>
              <p className="text-3xl font-bold">₾250K+</p>
              <p className="text-sm text-white/80">{t("landing.stats.totalPayouts")}</p>
            </div>
            <div>
              <p className="text-3xl font-bold">500+</p>
              <p className="text-sm text-white/80">{t("landing.stats.activeUsers")}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("landing.features.title")}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t("landing.hero.subtitle")}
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("explore.topTipsters")}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t("landing.cta.subtitle")}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {topTipsters.map((tipster) => (
              <Card 
                key={tipster.rank}
                className="hover-elevate cursor-pointer relative"
                onClick={() => {
                  setSelectedTipster(tipster);
                  setIsProfileDialogOpen(true);
                }}
                data-testid={`card-champion-${tipster.rank}`}
              >
                <CardContent className="p-6 text-center">
                  {/* Rank Badge - Top Left */}
                  <div className="absolute top-3 left-3">
                    <div className={`${getRankBadgeColor(tipster.rank)} text-white rounded-full w-10 h-10 flex items-center justify-center font-bold shadow-lg text-sm`}>
                      {tipster.rank}<sup className="text-[10px]">{getRankSuffix(tipster.rank)}</sup>
                    </div>
                  </div>

                  {/* Avatar */}
                  <div className="mt-2 mb-4 flex justify-center">
                    <Avatar className="h-20 w-20">
                      <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                        {tipster.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  {/* Name */}
                  <h3 className="text-xl font-bold mb-1" data-testid={`text-champion-${tipster.rank}`}>
                    {tipster.username}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{tipster.totalSlips} {t("explore.matches")}</p>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">{t("explore.matches")}</p>
                      <p className="text-lg font-bold">{tipster.totalSlips}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">{t("explore.winRate")}</p>
                      <p className="text-lg font-bold text-green-600">{tipster.winRate}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">{t("profile.avgOdds")}</p>
                      <p className="text-lg font-bold text-primary">{tipster.avgOdds}x</p>
                    </div>
                  </div>

                  {/* Profile Button */}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full" 
                    data-testid={`button-profile-${tipster.rank}`}
                  >
                    {t("explore.viewDetails")}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link href="/explore">
              <Button variant="outline" size="lg" data-testid="button-view-full-leaderboard">
                {t("explore.topTipsters")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t("landing.cta.title")}
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            {t("landing.cta.subtitle")}
          </p>
          <Link href="/explore">
            <Button size="lg" variant="secondary" className="text-lg px-8" data-testid="button-explore-cta">
              {t("header.explore")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
      <Footer />

      {/* User Profile Dialog */}
      <Dialog open={isProfileDialogOpen} onOpenChange={setIsProfileDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh]" data-testid="dialog-user-profile">
          {selectedTipster && (
            <div className="flex flex-col h-full">
              <DialogHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                      {selectedTipster.username.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <DialogTitle className="text-3xl mb-2">{selectedTipster.username}</DialogTitle>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="secondary" className="gap-1">
                        <Trophy className="h-3 w-3" />
                        Rank #{selectedTipster.rank}
                      </Badge>
                      <Badge variant="default">
                        {selectedTipster.totalSlips} Total Slips
                      </Badge>
                    </div>
                  </div>
                </div>
              </DialogHeader>

              <ScrollArea className="flex-1 -mx-6 px-6">
                <div className="space-y-6 py-4">
                  {/* Stats Grid */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">{t("profile.stats")}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-sm text-muted-foreground mb-1">{t("explore.winRate")}</p>
                          <p className="text-2xl font-bold text-green-600">{selectedTipster.winRate}%</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-sm text-muted-foreground mb-1">{t("profile.avgOdds")}</p>
                          <p className="text-2xl font-bold text-primary">{selectedTipster.avgOdds}x</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-sm text-muted-foreground mb-1">{t("explore.matches")}</p>
                          <p className="text-2xl font-bold">{selectedTipster.totalSlips}</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-sm text-muted-foreground mb-1">{t("explore.totalSales")}</p>
                          <p className="text-2xl font-bold text-green-600">₾{selectedTipster.profit.toLocaleString()}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  {/* Active Bet Slips */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">{t("profile.activeSlips")}</h3>
                    {getUserBetSlips(selectedTipster.username).length > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {getUserBetSlips(selectedTipster.username).map((slip) => (
                          <CompactSlipCard key={slip.id} slip={slip} />
                        ))}
                      </div>
                    ) : (
                      <Card>
                        <CardContent className="p-8 text-center text-muted-foreground">
                          <User className="h-12 w-12 mx-auto mb-3 opacity-50" />
                          <p>{t("profile.noSlips")}</p>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </ScrollArea>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
