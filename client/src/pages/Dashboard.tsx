import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatCard from "@/components/StatCard";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DollarSign, TrendingUp, ShoppingCart, FileText, CheckCircle2, XCircle, Clock, Plus, Lightbulb, Trophy, Unlock } from "lucide-react";
import { Link } from "wouter";
import SportIcon, { SportType } from "@/components/SportIcon";

const purchasedSlips = [
  { 
    id: "1", 
    title: "Lakers & Chiefs Parlay", 
    status: "pending", 
    price: 10, 
    potentialWin: 52,
    sports: ["basketball" as SportType, "football" as SportType],
    odds: 5.2,
    legsCount: 2,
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
    insight: "Lakers have dominated at home this season with a 12-3 record. Warriors are on a 3-game road losing streak. Chiefs have covered the spread in 8 of their last 10 games."
  },
  { 
    id: "2", 
    title: "Premier League Treble", 
    status: "won", 
    price: 15, 
    potentialWin: 112,
    sports: ["soccer" as SportType],
    odds: 7.5,
    legsCount: 3,
    legs: [
      {
        event: "Arsenal vs Liverpool",
        selection: "Arsenal to win",
        odds: 2.5,
        sport: "soccer" as SportType,
        league: "EPL",
      },
      {
        event: "Manchester City vs Tottenham",
        selection: "Over 2.5 goals",
        odds: 1.8,
        sport: "soccer" as SportType,
        league: "EPL",
      },
      {
        event: "Newcastle vs Aston Villa",
        selection: "Newcastle -1 handicap",
        odds: 2.1,
        sport: "soccer" as SportType,
        league: "EPL",
      },
    ],
    insight: "All three matches feature strong home teams with excellent recent form. Arsenal unbeaten at home, City's attack is firing on all cylinders, and Newcastle dominant in front of their fans."
  },
  { 
    id: "3", 
    title: "NBA Total Points Over", 
    status: "lost", 
    price: 8, 
    potentialWin: 25,
    sports: ["basketball" as SportType],
    odds: 3.1,
    legsCount: 2,
    legs: [
      {
        event: "Phoenix Suns vs Boston Celtics",
        selection: "Over 225.5 total points",
        odds: 1.9,
        sport: "basketball" as SportType,
        league: "NBA",
      },
      {
        event: "Dallas Mavericks vs Miami Heat",
        selection: "Over 218.5 total points",
        odds: 1.85,
        sport: "basketball" as SportType,
        league: "NBA",
      },
    ],
    insight: "Both games feature high-powered offenses. Suns and Celtics averaging 118+ PPG each. Mavericks with elite scoring, Heat playing up-tempo basketball recently."
  },
];

//todo: Mock data - toggle this to show empty state vs active seller state
const createdSlips: any[] = [];

export default function Dashboard() {
  const hasCreatedSlips = createdSlips.length > 0;
  const getStatusColor = (status: string) => {
    switch (status) {
      case "won": return "text-green-600";
      case "lost": return "text-red-600";
      case "pending": return "text-yellow-600";
      default: return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "won": return <CheckCircle2 className="h-4 w-4" />;
      case "lost": return <XCircle className="h-4 w-4" />;
      case "pending": return <Clock className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Track your betting activity and earnings
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Earnings"
            value={hasCreatedSlips ? "$1,234" : "$0"}
            icon={DollarSign}
            description="This month"
            trend={hasCreatedSlips ? { value: 12, positive: true } : undefined}
          />
          <StatCard
            title="Active Slips"
            value={hasCreatedSlips ? "8" : "0"}
            icon={FileText}
            description="Currently listed"
          />
          <StatCard
            title="Win Rate"
            value={hasCreatedSlips ? "68%" : "0%"}
            icon={TrendingUp}
            description="Last 30 days"
            trend={hasCreatedSlips ? { value: 5, positive: true } : undefined}
          />
          <StatCard
            title="Purchases"
            value="24"
            icon={ShoppingCart}
            description="Total bought"
          />
        </div>

        <Tabs defaultValue="purchased" className="space-y-6">
          <TabsList>
            <TabsTrigger value="purchased" data-testid="tab-purchased">Purchased Slips</TabsTrigger>
            <TabsTrigger value="created" data-testid="tab-created">Created Slips</TabsTrigger>
          </TabsList>

          <TabsContent value="purchased" className="space-y-4">
            {purchasedSlips.map((slip) => (
              <Card key={slip.id} className="hover-elevate">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold" data-testid={`text-purchased-title-${slip.id}`}>
                          {slip.title}
                        </h3>
                        <Badge
                          variant="outline"
                          className={getStatusColor(slip.status)}
                        >
                          <span className="flex items-center gap-1">
                            {getStatusIcon(slip.status)}
                            {slip.status}
                          </span>
                        </Badge>
                      </div>
                      <div className="flex gap-6 text-sm">
                        <div>
                          <span className="text-muted-foreground">Paid: </span>
                          <span className="font-semibold">${slip.price}</span>
                        </div>
                      </div>
                    </div>
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" data-testid={`button-view-${slip.id}`}>
                          View
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl max-h-[85vh]">
                        <DialogHeader>
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            {slip.sports.map((sport, idx) => (
                              <SportIcon key={idx} sport={sport} showLabel size="sm" />
                            ))}
                            <Badge variant="secondary" className="ml-auto">
                              {slip.legsCount}-leg parlay
                            </Badge>
                          </div>
                          <DialogTitle className="text-2xl">{slip.title}</DialogTitle>
                          <div className="flex items-center gap-2 pt-2">
                            <Badge
                              variant="outline"
                              className={getStatusColor(slip.status)}
                            >
                              <span className="flex items-center gap-1">
                                {getStatusIcon(slip.status)}
                                {slip.status}
                              </span>
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              Combined odds: <span className="font-bold text-primary">{slip.odds}x</span>
                            </span>
                          </div>
                        </DialogHeader>
                        
                        <ScrollArea className="max-h-[calc(85vh-200px)] pr-4">
                          <div className="space-y-6">
                            {/* Purchase Summary */}
                            <Card>
                              <CardContent className="p-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-sm text-muted-foreground mb-1">Paid</p>
                                    <p className="text-2xl font-bold">${slip.price}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-muted-foreground mb-1">Potential Win</p>
                                    <p className="text-2xl font-bold text-green-600">${slip.potentialWin}</p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>

                            {/* Bet Legs */}
                            <div>
                              <div className="flex items-center justify-between mb-3">
                                <h3 className="text-lg font-semibold">Bet Legs</h3>
                                <div className="flex items-center gap-1 text-sm text-green-600">
                                  <Unlock className="h-4 w-4" />
                                  <span>Unlocked</span>
                                </div>
                              </div>
                              <div className="space-y-3">
                                {slip.legs.map((leg, idx) => (
                                  <Card key={idx}>
                                    <CardContent className="p-4">
                                      <div className="flex items-start justify-between gap-2">
                                        <div className="flex-1">
                                          <div className="flex items-center gap-2 mb-2">
                                            <SportIcon sport={leg.sport} size="sm" />
                                            <Badge variant="outline" className="text-xs">{leg.league}</Badge>
                                          </div>
                                          <p className="font-medium mb-2">{leg.event}</p>
                                          <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-md px-3 py-2">
                                            <div className="flex items-center gap-2">
                                              <Unlock className="h-4 w-4 text-green-600" />
                                              <p className="text-sm font-semibold text-green-800 dark:text-green-300">
                                                {leg.selection}
                                              </p>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="text-right">
                                          <p className="text-lg font-bold text-primary">
                                            {leg.odds}x
                                          </p>
                                        </div>
                                      </div>
                                    </CardContent>
                                  </Card>
                                ))}
                                
                                <div className="flex justify-between items-center pt-2 border-t">
                                  <span className="font-semibold">Combined Odds:</span>
                                  <span className="text-2xl font-bold text-primary">
                                    {slip.odds}x
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Tipster's Insight */}
                            <Card>
                              <CardHeader>
                                <h3 className="text-lg font-semibold">Tipster's Insight</h3>
                              </CardHeader>
                              <CardContent>
                                <p className="text-muted-foreground">{slip.insight}</p>
                              </CardContent>
                            </Card>
                          </div>
                        </ScrollArea>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="created" className="space-y-4">
            {!hasCreatedSlips ? (
              <Card className="border-2 border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-16 px-4 text-center">
                  <div className="rounded-full bg-primary/10 p-6 mb-6">
                    <FileText className="h-12 w-12 text-primary" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3" data-testid="text-empty-state-title">
                    Start Earning from Your Tips
                  </h3>
                  
                  <p className="text-muted-foreground text-lg mb-8 max-w-md">
                    You haven't created any bet slips yet. Share your winning predictions and earn money when they succeed!
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 max-w-3xl">
                    <div className="flex flex-col items-center gap-2 p-4">
                      <div className="rounded-full bg-primary/10 p-3">
                        <Lightbulb className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-semibold">Share Your Picks</h4>
                      <p className="text-sm text-muted-foreground">
                        Create slips with your best predictions
                      </p>
                    </div>
                    
                    <div className="flex flex-col items-center gap-2 p-4">
                      <div className="rounded-full bg-primary/10 p-3">
                        <DollarSign className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-semibold">Earn Revenue</h4>
                      <p className="text-sm text-muted-foreground">
                        Get paid when users buy your slips
                      </p>
                    </div>
                    
                    <div className="flex flex-col items-center gap-2 p-4">
                      <div className="rounded-full bg-primary/10 p-3">
                        <Trophy className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-semibold">Build Reputation</h4>
                      <p className="text-sm text-muted-foreground">
                        Climb the leaderboard as you win
                      </p>
                    </div>
                  </div>

                  <Link href="/create">
                    <Button size="lg" className="text-lg px-8" data-testid="button-create-first-slip">
                      <Plus className="mr-2 h-5 w-5" />
                      Create Your First Bet Slip
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              createdSlips.map((slip) => (
                <Card key={slip.id} className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold" data-testid={`text-created-title-${slip.id}`}>
                            {slip.title}
                          </h3>
                          <Badge variant={slip.status === "active" ? "default" : "secondary"}>
                            {slip.status}
                          </Badge>
                        </div>
                        <div className="flex gap-6 text-sm">
                          <div>
                            <span className="text-muted-foreground">Price: </span>
                            <span className="font-semibold">${slip.price}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Sold: </span>
                            <span className="font-semibold">{slip.sold} copies</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Earned: </span>
                            <span className="font-semibold text-green-600">${slip.price * slip.sold}</span>
                          </div>
                        </div>
                      </div>
                      <Link href={`/slip/${slip.id}`}>
                        <Button variant="outline" size="sm" data-testid={`button-edit-${slip.id}`}>
                          Edit
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </main>
      
      <Footer />
    </div>
  );
}
