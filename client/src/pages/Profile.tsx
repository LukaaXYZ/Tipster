import { useRoute } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, TrendingUp, Trophy, Calendar } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const performanceData = [
  { month: "Jan", winRate: 62 },
  { month: "Feb", winRate: 65 },
  { month: "Mar", winRate: 68 },
  { month: "Apr", winRate: 66 },
  { month: "May", winRate: 70 },
  { month: "Jun", winRate: 68 },
];

const recentSlips = [
  { id: "1", title: "Lakers Moneyline", status: "won", odds: 2.4 },
  { id: "2", title: "Premier League Parlay", status: "won", odds: 5.2 },
  { id: "3", title: "NHL Over/Under", status: "lost", odds: 3.1 },
  { id: "4", title: "NBA Spread", status: "won", odds: 2.8 },
];

export default function Profile() {
  const [, params] = useRoute("/profile/:username?");
  const username = params?.username || "ProTipster";

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <Card>
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <Avatar className="h-24 w-24">
                  <AvatarFallback className="text-3xl bg-primary text-primary-foreground">
                    {username.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h1 className="text-3xl font-bold mb-2" data-testid="text-username">
                        {username}
                      </h1>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                          <span className="font-semibold text-lg">4.8</span>
                        </div>
                        <span className="text-muted-foreground">•</span>
                        <Badge variant="secondary">
                          <Trophy className="h-3 w-3 mr-1" />
                          Rank #8
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">
                        Professional sports bettor specializing in NBA and NFL predictions
                      </p>
                    </div>
                    <Button data-testid="button-follow">Follow</Button>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-2xl font-bold text-green-600">68%</p>
                      <p className="text-sm text-muted-foreground">Win Rate</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">156</p>
                      <p className="text-sm text-muted-foreground">Total Slips</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-600">$4,890</p>
                      <p className="text-sm text-muted-foreground">Total Earnings</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">892</p>
                      <p className="text-sm text-muted-foreground">Followers</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="performance" className="space-y-6">
            <TabsList>
              <TabsTrigger value="performance" data-testid="tab-performance">Performance</TabsTrigger>
              <TabsTrigger value="history" data-testid="tab-history">History</TabsTrigger>
            </TabsList>

            <TabsContent value="performance">
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Win Rate Trend</h2>
                  <p className="text-sm text-muted-foreground">Last 6 months performance</p>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="winRate"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={{ fill: "hsl(var(--primary))" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="rounded-lg bg-green-500/10 p-2">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">106</p>
                        <p className="text-sm text-muted-foreground">Wins</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="rounded-lg bg-red-500/10 p-2">
                        <TrendingUp className="h-5 w-5 text-red-600 rotate-180" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">50</p>
                        <p className="text-sm text-muted-foreground">Losses</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="rounded-lg bg-primary/10 p-2">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">8</p>
                        <p className="text-sm text-muted-foreground">Avg per month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="history">
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Recent Slips</h2>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentSlips.map((slip) => (
                      <div key={slip.id} className="flex items-center justify-between p-4 border rounded-md hover-elevate">
                        <div>
                          <h3 className="font-semibold" data-testid={`text-slip-${slip.id}`}>
                            {slip.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">Odds: {slip.odds}x</p>
                        </div>
                        <Badge
                          variant={slip.status === "won" ? "default" : "destructive"}
                          className={slip.status === "won" ? "bg-green-600" : ""}
                        >
                          {slip.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
