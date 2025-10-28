import { useRoute } from "wouter";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import SportIcon, { SportType } from "@/components/SportIcon";
import { Clock, Star, TrendingUp, Shield, Lock, Unlock, Flame } from "lucide-react";
import { Link } from "wouter";

const mockSlipDetails = {
  id: "1",
  title: "Lakers & Chiefs Parlay Win",
  sports: ["basketball" as SportType, "football" as SportType],
  odds: 5.2,
  price: 10,
  potentialPayout: 52,
  creator: {
    username: "ProTipster",
    winRate: 68,
    rating: 4.8,
    totalSlips: 156,
  },
  legsCount: 2,
  startsIn: "2h 15m",
  isTrending: true,
  salesCount: 28,
  legs: [
    {
      event: "Los Angeles Lakers vs Golden State Warriors",
      selection: "Lakers to win",
      odds: 2.4,
      sport: "basketball" as SportType,
      league: "NBA",
    },
    {
      event: "Kansas City Chiefs vs Denver Broncos",
      selection: "Chiefs -7.5 spread",
      odds: 2.17,
      sport: "football" as SportType,
      league: "NFL",
    },
  ],
  insight: "Lakers have dominated at home this season with a 12-3 record. Warriors are on a 3-game road losing streak. Chiefs have covered the spread in 8 of their last 10 games, and Broncos defense has struggled against top-tier offenses.",
};

export default function SlipDetail() {
  const [, params] = useRoute("/slip/:id");
  const { toast } = useToast();
  const [isPurchased, setIsPurchased] = useState(false);

  const handlePurchase = () => {
    setIsPurchased(true);
    toast({
      title: "Slip Purchased!",
      description: "Bet details unlocked! You'll only be charged if it wins.",
    });
    console.log("Purchased slip:", params?.id);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                {mockSlipDetails.sports.map((sport, idx) => (
                  <SportIcon key={idx} sport={sport} showLabel />
                ))}
                <div className="flex gap-2 ml-auto">
                  {mockSlipDetails.isTrending && (
                    <Badge variant="default" className="bg-orange-500 hover:bg-orange-600 text-white gap-1">
                      <Flame className="h-3 w-3" />
                      Trending
                    </Badge>
                  )}
                  <Badge variant="secondary">
                    {mockSlipDetails.legsCount}-leg parlay
                  </Badge>
                </div>
              </div>
              <h1 className="text-3xl font-bold mb-2" data-testid="text-slip-title">
                {mockSlipDetails.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>Starts in {mockSlipDetails.startsIn}</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  <span className="font-semibold text-primary">{mockSlipDetails.odds}x combined odds</span>
                </div>
                {mockSlipDetails.isTrending && mockSlipDetails.salesCount && (
                  <div className="flex items-center gap-1 text-orange-600 font-medium">
                    <Flame className="h-4 w-4" />
                    <span>{mockSlipDetails.salesCount} purchased today</span>
                  </div>
                )}
              </div>
            </div>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <h2 className="text-xl font-semibold">Bet Legs</h2>
                {!isPurchased && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Lock className="h-4 w-4" />
                    <span>Purchase to unlock picks</span>
                  </div>
                )}
                {isPurchased && (
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <Unlock className="h-4 w-4" />
                    <span>Unlocked</span>
                  </div>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                {mockSlipDetails.legs.map((leg, idx) => (
                  <div key={idx} className="border rounded-md p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <SportIcon sport={leg.sport} size="sm" />
                          <Badge variant="outline" className="text-xs">{leg.league}</Badge>
                        </div>
                        <p className="font-medium mb-2">{leg.event}</p>
                        
                        {isPurchased ? (
                          <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-md px-3 py-2">
                            <div className="flex items-center gap-2">
                              <Unlock className="h-4 w-4 text-green-600" />
                              <p className="text-sm font-semibold text-green-800 dark:text-green-300">
                                {leg.selection}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="bg-muted/50 border border-dashed rounded-md px-3 py-2">
                            <div className="flex items-center gap-2">
                              <Lock className="h-4 w-4 text-muted-foreground" />
                              <p className="text-sm text-muted-foreground italic">
                                Bet details hidden - Purchase to unlock
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-primary" data-testid={`text-leg-odds-${idx}`}>
                          {leg.odds}x
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="border-t pt-4 flex justify-between items-center">
                  <span className="font-semibold">Combined Odds:</span>
                  <span className="text-2xl font-bold text-primary" data-testid="text-combined-odds">
                    {mockSlipDetails.odds}x
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold">Tipster's Insight</h2>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{mockSlipDetails.insight}</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <h2 className="text-xl font-semibold">
                  {isPurchased ? "Purchased" : "Purchase Summary"}
                </h2>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price:</span>
                    <span className="text-2xl font-bold" data-testid="text-price">${mockSlipDetails.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Potential Win:</span>
                    <span className="text-xl font-semibold text-green-600" data-testid="text-potential-win">
                      ${mockSlipDetails.potentialPayout}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Combined Odds:</span>
                    <span className="text-xl font-bold text-primary">
                      {mockSlipDetails.odds}x
                    </span>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Risk-Free Guarantee</p>
                      <p className="text-xs text-muted-foreground">
                        You will only be charged if this tip wins. Automatically refunded if it loses.
                      </p>
                    </div>
                  </div>
                </div>

                {!isPurchased && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button className="w-full" size="lg" data-testid="button-buy-slip">
                        <Lock className="mr-2 h-4 w-4" />
                        Purchase & Unlock - ${mockSlipDetails.price}
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Confirm Purchase</AlertDialogTitle>
                        <AlertDialogDescription>
                          You are about to buy "{mockSlipDetails.title}" for ${mockSlipDetails.price}.
                          <br /><br />
                          <strong>Remember:</strong> You will only be charged if the slip wins. The bet details will be unlocked immediately after purchase.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel data-testid="button-cancel-purchase">Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handlePurchase} data-testid="button-confirm-purchase">
                          Confirm Purchase
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}

                {isPurchased && (
                  <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-green-700 dark:text-green-300">
                      <Unlock className="h-5 w-5" />
                      <div>
                        <p className="font-semibold">Slip Unlocked!</p>
                        <p className="text-sm">Bet details are now visible above</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="border-t pt-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {mockSlipDetails.creator.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-semibold" data-testid="text-creator-name">
                        {mockSlipDetails.creator.username}
                      </p>
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                        <span>{mockSlipDetails.creator.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Win Rate:</span>
                      <span className="font-semibold">{mockSlipDetails.creator.winRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Slips:</span>
                      <span className="font-semibold">{mockSlipDetails.creator.totalSlips}</span>
                    </div>
                  </div>
                  
                  <Link href={`/profile/${mockSlipDetails.creator.username}`}>
                    <Button variant="outline" className="w-full mt-4" data-testid="button-view-profile">
                      View Full Profile
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
