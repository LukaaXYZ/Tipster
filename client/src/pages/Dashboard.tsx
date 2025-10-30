import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatCard from "@/components/StatCard";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, TrendingUp, ShoppingCart, FileText, CheckCircle2, XCircle, Clock, Plus, Lightbulb, Trophy } from "lucide-react";
import { Link } from "wouter";

const purchasedSlips = [
  { id: "1", title: "Lakers & Chiefs Parlay", status: "pending", price: 10, potentialWin: 52 },
  { id: "2", title: "Premier League Treble", status: "won", price: 15, potentialWin: 112 },
  { id: "3", title: "NBA Total Points Over", status: "lost", price: 8, potentialWin: 25 },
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
                        <div>
                          <span className="text-muted-foreground">Potential: </span>
                          <span className="font-semibold text-green-600">${slip.potentialWin}</span>
                        </div>
                      </div>
                    </div>
                    <Link href={`/slip/${slip.id}`}>
                      <Button variant="outline" size="sm" data-testid={`button-view-${slip.id}`}>
                        View
                      </Button>
                    </Link>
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
