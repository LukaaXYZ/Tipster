import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BetSlipCard, { BetSlip } from "@/components/BetSlipCard";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Flame, Trophy, TrendingUp, Star, Lock, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import SportIcon from "@/components/SportIcon";

const trendingSlips: BetSlip[] = [
  {
    id: "t1",
    title: "Multi-Sport Weekend Parlay",
    sports: ["football", "basketball", "soccer"],
    odds: 12.5,
    price: 20,
    potentialPayout: 250,
    creator: { username: "AllSportsPro", winRate: 75, rating: 5.0 },
    legsCount: 5,
    isTrending: true,
    salesCount: 48,
    matchups: [
      { event: "Kansas City Chiefs vs Denver Broncos", league: "NFL" },
      { event: "Los Angeles Lakers vs Golden State Warriors", league: "NBA" },
      { event: "Manchester United vs Chelsea", league: "EPL" },
      { event: "Phoenix Suns vs Boston Celtics", league: "NBA" },
      { event: "Real Madrid vs Barcelona", league: "La Liga" },
    ],
  },
  {
    id: "t2",
    title: "Premier League Treble",
    sports: ["soccer"],
    odds: 7.5,
    price: 15,
    potentialPayout: 112,
    creator: { username: "SoccerGuru", winRate: 72, rating: 4.9 },
    legsCount: 3,
    isTrending: true,
    salesCount: 35,
    matchups: [
      { event: "Arsenal vs Liverpool", league: "EPL" },
      { event: "Manchester City vs Tottenham", league: "EPL" },
      { event: "Newcastle vs Aston Villa", league: "EPL" },
    ],
  },
  {
    id: "t3",
    title: "Lakers & Chiefs Parlay Win",
    sports: ["basketball", "football"],
    odds: 5.2,
    price: 10,
    potentialPayout: 52,
    creator: { username: "ProTipster", winRate: 68, rating: 4.8 },
    legsCount: 2,
    isTrending: true,
    salesCount: 28,
    matchups: [
      { event: "Los Angeles Lakers vs Golden State Warriors", league: "NBA" },
      { event: "Kansas City Chiefs vs Denver Broncos", league: "NFL" },
    ],
  },
  {
    id: "t4",
    title: "NHL Multi-Game Parlay",
    sports: ["hockey"],
    odds: 6.8,
    price: 12,
    potentialPayout: 81,
    creator: { username: "IceKing", winRate: 70, rating: 4.8 },
    legsCount: 4,
    isTrending: true,
    salesCount: 22,
    matchups: [
      { event: "Toronto Maple Leafs vs Montreal Canadiens", league: "NHL" },
      { event: "Edmonton Oilers vs Calgary Flames", league: "NHL" },
      { event: "Boston Bruins vs New York Rangers", league: "NHL" },
      { event: "Tampa Bay Lightning vs Florida Panthers", league: "NHL" },
    ],
  },
  {
    id: "t5",
    title: "NBA Triple Header",
    sports: ["basketball"],
    odds: 8.2,
    price: 18,
    potentialPayout: 147,
    creator: { username: "HoopsExpert", winRate: 73, rating: 4.9 },
    legsCount: 3,
    isTrending: true,
    salesCount: 31,
    matchups: [
      { event: "Milwaukee Bucks vs Brooklyn Nets", league: "NBA" },
      { event: "Dallas Mavericks vs LA Clippers", league: "NBA" },
      { event: "Miami Heat vs Philadelphia 76ers", league: "NBA" },
    ],
  },
  {
    id: "t6",
    title: "College Football Parlay",
    sports: ["football"],
    odds: 9.5,
    price: 16,
    potentialPayout: 152,
    creator: { username: "CollegePro", winRate: 69, rating: 4.7 },
    legsCount: 4,
    isTrending: true,
    salesCount: 19,
    matchups: [
      { event: "Alabama vs Georgia", league: "NCAA" },
      { event: "Ohio State vs Michigan", league: "NCAA" },
      { event: "USC vs Notre Dame", league: "NCAA" },
      { event: "Texas vs Oklahoma", league: "NCAA" },
    ],
  },
];

const leaderboardData = [
  { 
    rank: 1, 
    username: "BetMaster", 
    winRate: 72, 
    avgOdds: 4.2,
    totalSlips: 234, 
    profit: 12450
  },
  { 
    rank: 2, 
    username: "ProPredictor", 
    winRate: 68, 
    avgOdds: 5.1,
    totalSlips: 198, 
    profit: 10230
  },
  { 
    rank: 3, 
    username: "OddsGuru", 
    winRate: 65, 
    avgOdds: 6.8,
    totalSlips: 276, 
    profit: 8920
  },
  { 
    rank: 4, 
    username: "SportsSage", 
    winRate: 71, 
    avgOdds: 3.9,
    totalSlips: 156, 
    profit: 7840
  },
  { 
    rank: 5, 
    username: "AllSportsPro", 
    winRate: 75, 
    avgOdds: 7.2,
    totalSlips: 145, 
    profit: 8200
  },
  { 
    rank: 6, 
    username: "TipKing", 
    winRate: 64, 
    avgOdds: 5.5,
    totalSlips: 189, 
    profit: 6550
  },
  { 
    rank: 7, 
    username: "BetGenius", 
    winRate: 69, 
    avgOdds: 4.8,
    totalSlips: 145, 
    profit: 5920
  },
  { 
    rank: 8, 
    username: "ProTipster", 
    winRate: 68, 
    avgOdds: 5.2,
    totalSlips: 156, 
    profit: 4890
  },
];

function CompactSlipCard({ slip }: { slip: BetSlip }) {
  return (
    <Card 
      className="hover-elevate border-orange-500/50 h-full"
      data-testid={`card-slip-${slip.id}`}
    >
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex gap-1">
            {slip.sports.slice(0, 2).map((sport, idx) => (
              <SportIcon key={idx} sport={sport} size="sm" />
            ))}
            {slip.sports.length > 2 && (
              <Badge variant="secondary" className="text-xs px-1.5">
                +{slip.sports.length - 2}
              </Badge>
            )}
          </div>
          <Badge variant="default" className="bg-orange-500 hover:bg-orange-600 text-white gap-1 shrink-0">
            <Flame className="h-3 w-3" />
            Hot
          </Badge>
        </div>

        <h3 className="font-semibold text-sm leading-tight line-clamp-2" data-testid={`text-slip-title-${slip.id}`}>
          {slip.title}
        </h3>

        <div className="flex items-center gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Odds</p>
            <p className="text-lg font-bold text-primary" data-testid={`text-odds-${slip.id}`}>
              {slip.odds}x
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Price</p>
            <p className="text-lg font-bold" data-testid={`text-price-${slip.id}`}>
              ${slip.price}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarFallback className="text-xs bg-primary text-primary-foreground">
              {slip.creator.username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium truncate" data-testid={`text-creator-${slip.id}`}>
              {slip.creator.username}
            </p>
            <p className="text-xs text-muted-foreground">{slip.creator.winRate}% win</p>
          </div>
        </div>

        {slip.salesCount !== undefined && (
          <div className="flex items-center gap-1 text-xs text-orange-600 font-medium">
            <Flame className="h-3 w-3" />
            <span>{slip.salesCount} sold</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function Explore() {
  const [selectedSlip, setSelectedSlip] = useState<BetSlip | null>(null);

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return "from-yellow-400 to-yellow-600";
      case 2: return "from-gray-300 to-gray-500";
      case 3: return "from-amber-500 to-amber-700";
      default: return "from-primary/20 to-primary/40";
    }
  };

  const getPointColor = (rank: number) => {
    switch (rank) {
      case 1: return "#eab308";
      case 2: return "#9ca3af";
      case 3: return "#f59e0b";
      default: return "hsl(var(--primary))";
    }
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card border rounded-lg p-3 shadow-lg">
          <p className="font-semibold mb-2">#{data.rank} {data.username}</p>
          <div className="space-y-1 text-sm">
            <p className="text-green-600">Win Rate: {data.winRate}%</p>
            <p className="text-primary">Avg Odds: {data.avgOdds}x</p>
            <p className="text-muted-foreground">Profit: ${data.profit.toLocaleString()}</p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1">
        {/* Trending Slips Section */}
        <section className="bg-gradient-to-b from-orange-50 to-background dark:from-orange-950/20 dark:to-background border-b">
          <div className="container mx-auto px-4 py-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-full bg-orange-500 p-2">
                <Flame className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Trending Bet Slips</h2>
                <p className="text-muted-foreground">
                  Hot picks with the most purchases today
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {trendingSlips.map((slip) => (
                <Dialog key={slip.id}>
                  <DialogTrigger asChild>
                    <button 
                      className="text-left w-full"
                      data-testid={`button-open-slip-${slip.id}`}
                    >
                      <CompactSlipCard slip={slip} />
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="dialog-slip-detail">
                    <DialogHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <DialogTitle className="text-2xl mb-2">{slip.title}</DialogTitle>
                          <div className="flex items-center gap-2 flex-wrap">
                            {slip.sports.map((sport, idx) => (
                              <SportIcon key={idx} sport={sport} size="sm" />
                            ))}
                            <Badge variant="default" className="bg-orange-500 text-white gap-1">
                              <Flame className="h-3 w-3" />
                              Trending
                            </Badge>
                            <Badge variant="secondary">
                              {slip.legsCount}-leg parlay
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </DialogHeader>

                    <div className="space-y-6 pt-4">
                      {/* Matchups */}
                      {slip.matchups && slip.matchups.length > 0 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-lg">Matchups</h3>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Lock className="h-4 w-4" />
                              <span>Bets hidden until purchase</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            {slip.matchups.map((matchup, idx) => (
                              <div key={idx} className="bg-muted/50 rounded-lg p-3">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-medium">{matchup.event}</span>
                                  {matchup.league && (
                                    <Badge variant="outline" className="shrink-0">
                                      {matchup.league}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Stats Grid */}
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                          <p className="text-sm text-muted-foreground mb-1">Combined Odds</p>
                          <p className="text-3xl font-bold text-primary">{slip.odds}x</p>
                        </div>
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                          <p className="text-sm text-muted-foreground mb-1">Price</p>
                          <p className="text-3xl font-bold">${slip.price}</p>
                        </div>
                        <div className="text-center p-4 bg-muted/30 rounded-lg">
                          <p className="text-sm text-muted-foreground mb-1">Potential Win</p>
                          <p className="text-3xl font-bold text-green-600">${slip.potentialPayout}</p>
                        </div>
                      </div>

                      {/* Creator Info */}
                      <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                        <Avatar className="h-16 w-16">
                          <AvatarFallback className="text-xl bg-primary text-primary-foreground">
                            {slip.creator.username.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-semibold text-lg mb-1">{slip.creator.username}</p>
                          <div className="flex items-center gap-3 text-sm">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                              <span>{slip.creator.rating}</span>
                            </div>
                            <span className="text-muted-foreground">•</span>
                            <span className="text-green-600 font-medium">{slip.creator.winRate}% win rate</span>
                          </div>
                        </div>
                        <Link href={`/profile/${slip.creator.username}`}>
                          <Button variant="outline" size="sm">View Profile</Button>
                        </Link>
                      </div>

                      {/* Sales Info */}
                      {slip.salesCount !== undefined && (
                        <div className="flex items-center justify-center gap-2 text-orange-600 font-medium p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                          <Flame className="h-5 w-5" />
                          <span>{slip.salesCount} people purchased this slip today</span>
                        </div>
                      )}

                      {/* Purchase Button */}
                      <div className="space-y-2">
                        <Link href={`/slip/${slip.id}`}>
                          <Button className="w-full" size="lg" data-testid="button-purchase-dialog">
                            Purchase for ${slip.price}
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </Button>
                        </Link>
                        <p className="text-xs text-center text-muted-foreground">
                          Only pay if all bets win
                        </p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </div>
        </section>

        {/* Leaderboard Section */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <div className="rounded-full bg-primary p-2">
                <Trophy className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">Top Tipsters</h2>
                <p className="text-muted-foreground">
                  Ranked by win rate and average odds
                </p>
              </div>
            </div>

            <Tabs defaultValue="grid" className="space-y-6">
              <TabsList>
                <TabsTrigger value="grid" data-testid="tab-grid">Grid View</TabsTrigger>
                <TabsTrigger value="chart" data-testid="tab-chart">Performance Chart</TabsTrigger>
              </TabsList>

              <TabsContent value="grid" className="space-y-6">
                {/* Top 3 Podium */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {leaderboardData.slice(0, 3).map((tipster) => (
                    <Card key={tipster.rank} className="hover-elevate">
                      <CardContent className="p-6">
                        <div className="text-center space-y-4">
                          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${getRankColor(tipster.rank)} flex items-center justify-center text-white font-bold text-xl mx-auto`}>
                            #{tipster.rank}
                          </div>
                          
                          <Avatar className="h-20 w-20 mx-auto border-4 border-background shadow-lg">
                            <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                              {tipster.username.slice(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div>
                            <h3 className="text-xl font-bold mb-1" data-testid={`text-leader-${tipster.rank}`}>
                              {tipster.username}
                            </h3>
                            <div className="flex items-center justify-center gap-4 text-sm mb-4">
                              <div className="text-center">
                                <p className="text-2xl font-bold text-green-600">{tipster.winRate}%</p>
                                <p className="text-xs text-muted-foreground">Win Rate</p>
                              </div>
                              <div className="text-center">
                                <p className="text-2xl font-bold text-primary">{tipster.avgOdds}x</p>
                                <p className="text-xs text-muted-foreground">Avg Odds</p>
                              </div>
                            </div>
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Profit:</span>
                                <span className="font-bold text-green-600">${tipster.profit.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Slips:</span>
                                <span className="font-semibold">{tipster.totalSlips}</span>
                              </div>
                            </div>
                          </div>
                          
                          <Link href={`/profile/${tipster.username}`}>
                            <Button className="w-full" size="sm" variant="outline" data-testid={`button-view-profile-${tipster.rank}`}>
                              View Profile
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Compact Grid for Ranks 4-8 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {leaderboardData.slice(3).map((tipster) => (
                    <Card key={tipster.rank} className="hover-elevate">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getRankColor(tipster.rank)} flex items-center justify-center text-white font-bold text-sm`}>
                            #{tipster.rank}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold truncate" data-testid={`text-tipster-${tipster.rank}`}>
                              {tipster.username}
                            </h4>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                          <div>
                            <p className="text-xs text-muted-foreground">Win Rate</p>
                            <p className="text-lg font-bold text-green-600">{tipster.winRate}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Avg Odds</p>
                            <p className="text-lg font-bold text-primary">{tipster.avgOdds}x</p>
                          </div>
                        </div>
                        
                        <div className="text-xs space-y-1">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Profit:</span>
                            <span className="font-semibold text-green-600">${tipster.profit.toLocaleString()}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="chart">
                <Card>
                  <CardHeader>
                    <h3 className="text-xl font-semibold">Win Rate vs Average Odds</h3>
                    <p className="text-sm text-muted-foreground">
                      Visual comparison of top tipsters' performance metrics
                    </p>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <ScatterChart margin={{ top: 20, right: 20, bottom: 60, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="avgOdds" 
                          type="number" 
                          name="Avg Odds"
                          label={{ value: 'Average Odds', position: 'bottom', offset: 40 }}
                          domain={[3, 8]}
                        />
                        <YAxis 
                          dataKey="winRate" 
                          type="number" 
                          name="Win Rate"
                          label={{ value: 'Win Rate (%)', angle: -90, position: 'left', offset: 0 }}
                          domain={[60, 80]}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Scatter 
                          name="Tipsters" 
                          data={leaderboardData} 
                          fill="hsl(var(--primary))"
                        >
                          {leaderboardData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={getPointColor(entry.rank)} />
                          ))}
                        </Scatter>
                      </ScatterChart>
                    </ResponsiveContainer>
                    
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {leaderboardData.map((tipster) => (
                        <div key={tipster.rank} className="flex items-center gap-3 p-3 border rounded-md hover-elevate">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: getPointColor(tipster.rank) }}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold truncate">#{tipster.rank} {tipster.username}</span>
                            </div>
                            <div className="flex gap-4 text-xs text-muted-foreground">
                              <span>{tipster.winRate}% win</span>
                              <span>{tipster.avgOdds}x odds</span>
                              <span className="text-green-600">${tipster.profit.toLocaleString()}</span>
                            </div>
                          </div>
                          <Link href={`/profile/${tipster.username}`}>
                            <Button size="sm" variant="ghost" data-testid={`button-profile-chart-${tipster.rank}`}>
                              View
                            </Button>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="text-center mt-8">
              <Link href="/leaderboard">
                <Button variant="outline" size="lg" data-testid="button-view-full-leaderboard">
                  View Full Leaderboard
                  <TrendingUp className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
