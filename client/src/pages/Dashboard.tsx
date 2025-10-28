import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatCard from "@/components/StatCard";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, TrendingUp, ShoppingCart, FileText, CheckCircle2, XCircle, Clock } from "lucide-react";
import { Link } from "wouter";

const purchasedSlips = [
  { id: "1", title: "Lakers & Chiefs Parlay", status: "pending", price: 10, potentialWin: 52 },
  { id: "2", title: "Premier League Treble", status: "won", price: 15, potentialWin: 112 },
  { id: "3", title: "NBA Total Points Over", status: "lost", price: 8, potentialWin: 25 },
];

const createdSlips = [
  { id: "4", title: "NHL Multi-Game Parlay", status: "active", price: 12, sold: 23 },
  { id: "5", title: "Baseball Run Line Special", status: "settled", price: 10, sold: 45 },
];

export default function Dashboard() {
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
            value="$1,234"
            icon={DollarSign}
            description="This month"
            trend={{ value: 12, positive: true }}
          />
          <StatCard
            title="Active Slips"
            value="8"
            icon={FileText}
            description="Currently listed"
          />
          <StatCard
            title="Win Rate"
            value="68%"
            icon={TrendingUp}
            description="Last 30 days"
            trend={{ value: 5, positive: true }}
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
            {createdSlips.map((slip) => (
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
            ))}
          </TabsContent>
        </Tabs>
      </main>
      
      <Footer />
    </div>
  );
}
