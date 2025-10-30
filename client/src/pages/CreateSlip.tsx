import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import SportIcon, { SportType } from "@/components/SportIcon";
import { Plus, Trash2, Eye } from "lucide-react";
import { GiSoccerBall, GiTennisBall, GiBasketballBall, GiBaseballBat, GiAmericanFootballBall, GiHockey } from "react-icons/gi";

interface BetLeg {
  id: string;
  sport: SportType;
  event: string;
  selection: string;
  odds: number;
}

export default function CreateSlip() {
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [insight, setInsight] = useState("");
  const [legs, setLegs] = useState<BetLeg[]>([]);
  const [newLeg, setNewLeg] = useState<Partial<BetLeg>>({
    sport: "basketball",
    event: "",
    selection: "",
    odds: 0,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const addLeg = () => {
    if (!newLeg.event || !newLeg.selection || !newLeg.odds) {
      toast({
        title: "Missing Information",
        description: "Please fill in all leg details",
        variant: "destructive",
      });
      return;
    }
    
    const leg: BetLeg = {
      id: Date.now().toString(),
      sport: newLeg.sport as SportType,
      event: newLeg.event,
      selection: newLeg.selection,
      odds: newLeg.odds,
    };
    
    setLegs([...legs, leg]);
    setNewLeg({ sport: "basketball", event: "", selection: "", odds: 0 });
    toast({ title: "Leg Added", description: "Bet leg added to your slip" });
  };

  const removeLeg = (id: string) => {
    setLegs(legs.filter(leg => leg.id !== id));
  };

  const calculateCombinedOdds = () => {
    if (legs.length === 0) return 0;
    return legs.reduce((acc, leg) => acc * leg.odds, 1);
  };

  const handleSubmit = () => {
    if (!title || legs.length === 0 || !price) {
      toast({
        title: "Incomplete Slip",
        description: "Please add a title, at least one leg, and set a price",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Slip Created!",
      description: `Your slip "${title}" has been published to the marketplace.`,
    });
    console.log("Created slip:", { title, price, legs, insight });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 flex">
        {/* Left Sidebar */}
        <aside className="w-72 border-r bg-card p-4 space-y-4 overflow-y-auto">
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3 px-3">Top Sports</h3>
            
            <Accordion type="multiple" className="space-y-1">
              {/* Soccer */}
              <AccordionItem value="soccer" className="border-none">
                <AccordionTrigger className="py-3 px-3 hover:no-underline rounded-md hover-elevate">
                  <div className="flex items-center gap-3">
                    <GiSoccerBall className="h-5 w-5 text-purple-600" />
                    <span className="font-medium">Soccer</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-0">
                  <div className="space-y-1 pl-8">
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-premier-league">
                      Premier League
                    </button>
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-la-liga">
                      La Liga
                    </button>
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-champions-league">
                      Champions League
                    </button>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Tennis */}
              <AccordionItem value="tennis" className="border-none">
                <AccordionTrigger className="py-3 px-3 hover:no-underline rounded-md hover-elevate">
                  <div className="flex items-center gap-3">
                    <GiTennisBall className="h-5 w-5 text-green-600" />
                    <span className="font-medium">Tennis</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-0">
                  <div className="space-y-1 pl-8">
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-atp">
                      ATP Tour
                    </button>
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-wta">
                      WTA Tour
                    </button>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Basketball */}
              <AccordionItem value="basketball" className="border-none">
                <AccordionTrigger className="py-3 px-3 hover:no-underline rounded-md hover-elevate">
                  <div className="flex items-center gap-3">
                    <GiBasketballBall className="h-5 w-5 text-orange-500" />
                    <span className="font-medium">Basketball</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-0">
                  <div className="space-y-1 pl-8">
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-nba">
                      NBA
                    </button>
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-euroleague">
                      EuroLeague
                    </button>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Baseball */}
              <AccordionItem value="baseball" className="border-none">
                <AccordionTrigger className="py-3 px-3 hover:no-underline rounded-md hover-elevate">
                  <div className="flex items-center gap-3">
                    <GiBaseballBat className="h-5 w-5 text-blue-500" />
                    <span className="font-medium">Baseball</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-0">
                  <div className="space-y-1 pl-8">
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-mlb">
                      MLB
                    </button>
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-npb">
                      NPB
                    </button>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* American Football */}
              <AccordionItem value="football" className="border-none">
                <AccordionTrigger className="py-3 px-3 hover:no-underline rounded-md hover-elevate">
                  <div className="flex items-center gap-3">
                    <GiAmericanFootballBall className="h-5 w-5 text-blue-600" />
                    <span className="font-medium">American Football</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-0">
                  <div className="space-y-1 pl-8">
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-nfl">
                      NFL
                    </button>
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-ncaaf">
                      NCAA Football
                    </button>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Ice Hockey */}
              <AccordionItem value="hockey" className="border-none">
                <AccordionTrigger className="py-3 px-3 hover:no-underline rounded-md hover-elevate">
                  <div className="flex items-center gap-3">
                    <GiHockey className="h-5 w-5 text-red-500" />
                    <span className="font-medium">Ice Hockey</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-0">
                  <div className="space-y-1 pl-8">
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-nhl">
                      NHL
                    </button>
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-khl">
                      KHL
                    </button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Breadcrumb Navigation */}
            <div className="flex items-center gap-3 text-sm">
              <button className="text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md">Soccer</button>
              <span className="text-muted-foreground">›</span>
              <button className="text-muted-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md">England</button>
              <span className="text-muted-foreground">›</span>
              <span className="font-medium">Premier League</span>
            </div>

            {/* Tabs */}
            <div className="flex gap-2">
              <Button variant="default" size="sm" data-testid="tab-live-upcoming">
                Live & Upcoming
              </Button>
              <Button variant="ghost" size="sm" data-testid="tab-outrights">
                Outrights
              </Button>
              <Button variant="ghost" size="sm" data-testid="tab-all-soccer">
                All Soccer
              </Button>
            </div>

            {/* Premier League Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GiSoccerBall className="h-5 w-5" />
                <h1 className="text-xl font-bold">Premier League</h1>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Display</span>
                  <Button variant="outline" size="sm">
                    Standard
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Market</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Winner</span>
                </div>
              </div>
            </div>

            {/* Games Section */}
            <div className="space-y-4">
              {/* Date Header */}
              <div className="bg-card border rounded-md p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold">Premier League</h2>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <span className="text-lg">›</span>
                  </Button>
                </div>
                
                <div className="text-sm text-muted-foreground mb-4">November 1, 2025</div>

                {/* Game 1 */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Sat, Nov 01  7:00 PM</span>
                    <Badge variant="secondary" className="text-xs">1x2</Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs">B</div>
                        <span className="text-sm font-medium">Brighton & Hove Albion FC</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs">L</div>
                        <span className="text-sm font-medium">Leeds United</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex flex-col items-center min-w-[80px]">
                        <span className="text-xs text-muted-foreground">Brighton & Hove Albion ...</span>
                        <span className="text-sm font-semibold text-primary">1.88</span>
                      </Button>
                      <Button variant="outline" size="sm" className="flex flex-col items-center min-w-[80px]">
                        <span className="text-xs text-muted-foreground">Draw</span>
                        <span className="text-sm font-semibold text-primary">3.80</span>
                      </Button>
                      <Button variant="outline" size="sm" className="flex flex-col items-center min-w-[80px]">
                        <span className="text-xs text-muted-foreground">Leeds United</span>
                        <span className="text-sm font-semibold text-primary">4.10</span>
                      </Button>
                    </div>
                    <Button variant="outline" size="sm" className="font-semibold">
                      +111
                    </Button>
                  </div>
                </div>

                {/* Game 2 */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Sat, Nov 01  7:00 PM</span>
                    <Badge variant="secondary" className="text-xs">1x2</Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs">B</div>
                        <span className="text-sm font-medium">Burnley FC</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs">A</div>
                        <span className="text-sm font-medium">Arsenal FC</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex flex-col items-center min-w-[80px]">
                        <span className="text-xs text-muted-foreground">Burnley FC</span>
                        <span className="text-sm font-semibold text-primary">11.00</span>
                      </Button>
                      <Button variant="outline" size="sm" className="flex flex-col items-center min-w-[80px]">
                        <span className="text-xs text-muted-foreground">Draw</span>
                        <span className="text-sm font-semibold text-primary">5.80</span>
                      </Button>
                      <Button variant="outline" size="sm" className="flex flex-col items-center min-w-[80px]">
                        <span className="text-xs text-muted-foreground">Arsenal FC</span>
                        <span className="text-sm font-semibold text-primary">1.29</span>
                      </Button>
                    </div>
                    <Button variant="outline" size="sm" className="font-semibold">
                      +111
                    </Button>
                  </div>
                </div>

                {/* Game 3 */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Sat, Nov 01  7:00 PM</span>
                    <Badge variant="secondary" className="text-xs">1x2</Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs">C</div>
                        <span className="text-sm font-medium">Crystal Palace FC</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-xs">B</div>
                        <span className="text-sm font-medium">Brentford FC</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex flex-col items-center min-w-[80px]">
                        <span className="text-xs text-muted-foreground">Crystal Palace FC</span>
                        <span className="text-sm font-semibold text-primary">1.94</span>
                      </Button>
                      <Button variant="outline" size="sm" className="flex flex-col items-center min-w-[80px]">
                        <span className="text-xs text-muted-foreground">Draw</span>
                        <span className="text-sm font-semibold text-primary">3.75</span>
                      </Button>
                      <Button variant="outline" size="sm" className="flex flex-col items-center min-w-[80px]">
                        <span className="text-xs text-muted-foreground">Brentford FC</span>
                        <span className="text-sm font-semibold text-primary">3.80</span>
                      </Button>
                    </div>
                    <Button variant="outline" size="sm" className="font-semibold">
                      +111
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
