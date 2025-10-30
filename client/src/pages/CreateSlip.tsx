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
import { Plus, Trash2, Eye, ChevronDown, Gamepad2, Flag, Trophy, Circle } from "lucide-react";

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
                    <Circle className="h-5 w-5 text-muted-foreground" />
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
                    <Circle className="h-5 w-5 text-muted-foreground" />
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
                    <Circle className="h-5 w-5 text-muted-foreground" />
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
                    <Circle className="h-5 w-5 text-muted-foreground" />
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
                    <Circle className="h-5 w-5 text-muted-foreground" />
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

              {/* Cricket */}
              <AccordionItem value="cricket" className="border-none">
                <AccordionTrigger className="py-3 px-3 hover:no-underline rounded-md hover-elevate">
                  <div className="flex items-center gap-3">
                    <Circle className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">Cricket</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-0">
                  <div className="space-y-1 pl-8">
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-ipl">
                      IPL
                    </button>
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-test">
                      Test Cricket
                    </button>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Ice Hockey */}
              <AccordionItem value="hockey" className="border-none">
                <AccordionTrigger className="py-3 px-3 hover:no-underline rounded-md hover-elevate">
                  <div className="flex items-center gap-3">
                    <Circle className="h-5 w-5 text-muted-foreground" />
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

              {/* Racing */}
              <AccordionItem value="racing" className="border-none">
                <AccordionTrigger className="py-3 px-3 hover:no-underline rounded-md hover-elevate">
                  <div className="flex items-center gap-3">
                    <Flag className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">Racing</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-0">
                  <div className="space-y-1 pl-8">
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-f1">
                      Formula 1
                    </button>
                    <button className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" data-testid="button-nascar">
                      NASCAR
                    </button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {/* All Sports */}
            <button 
              className="w-full flex items-center gap-3 p-3 rounded-md hover-elevate active-elevate-2 text-left mt-2"
              data-testid="button-all-sports"
            >
              <Trophy className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">All Sports</span>
            </button>

            {/* All Esports */}
            <button 
              className="w-full flex items-center gap-3 p-3 rounded-md hover-elevate active-elevate-2 text-left"
              data-testid="button-all-esports"
            >
              <Gamepad2 className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">All Esports</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">Create Bet Slip</h1>
                <p className="text-muted-foreground">
                  Share your betting predictions and earn from successful tips
                </p>
              </div>

              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Slip Details</h2>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Slip Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Lakers & Chiefs Parlay Win"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      data-testid="input-title"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="price">Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="10"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      data-testid="input-price"
                    />
                    <p className="text-xs text-muted-foreground">
                      Buyers only pay this amount if your tip wins
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="insight">Tipster's Insight (Optional)</Label>
                    <Textarea
                      id="insight"
                      placeholder="Share your analysis and reasoning for this bet..."
                      value={insight}
                      onChange={(e) => setInsight(e.target.value)}
                      rows={4}
                      data-testid="input-insight"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Add Bet Legs</h2>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Sport</Label>
                      <Select
                        value={newLeg.sport}
                        onValueChange={(value) => setNewLeg({ ...newLeg, sport: value as SportType })}
                      >
                        <SelectTrigger data-testid="select-sport">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="basketball">Basketball</SelectItem>
                          <SelectItem value="football">Football</SelectItem>
                          <SelectItem value="soccer">Soccer</SelectItem>
                          <SelectItem value="hockey">Hockey</SelectItem>
                          <SelectItem value="baseball">Baseball</SelectItem>
                          <SelectItem value="tennis">Tennis</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Odds</Label>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="2.5"
                        value={newLeg.odds || ""}
                        onChange={(e) => setNewLeg({ ...newLeg, odds: parseFloat(e.target.value) })}
                        data-testid="input-odds"
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label>Event</Label>
                      <Input
                        placeholder="e.g., Lakers vs Warriors"
                        value={newLeg.event}
                        onChange={(e) => setNewLeg({ ...newLeg, event: e.target.value })}
                        data-testid="input-event"
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label>Selection</Label>
                      <Input
                        placeholder="e.g., Lakers to win"
                        value={newLeg.selection}
                        onChange={(e) => setNewLeg({ ...newLeg, selection: e.target.value })}
                        data-testid="input-selection"
                      />
                    </div>
                  </div>

                  <Button onClick={addLeg} className="w-full" data-testid="button-add-leg">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Leg to Slip
                  </Button>

                  {legs.length > 0 && (
                    <div className="space-y-3 pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">Current Legs ({legs.length})</h3>
                        <Badge variant="secondary" className="text-sm">
                          Combined Odds: {calculateCombinedOdds().toFixed(2)}x
                        </Badge>
                      </div>
                      
                      {legs.map((leg) => (
                        <div key={leg.id} className="border rounded-md p-4 flex items-start justify-between gap-3">
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <SportIcon sport={leg.sport} size="sm" />
                              <span className="text-sm font-medium">{leg.event}</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{leg.selection}</p>
                            <p className="text-sm font-semibold text-primary">{leg.odds}x</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeLeg(leg.id)}
                            data-testid={`button-remove-leg-${leg.id}`}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="flex gap-4">
                <Button variant="outline" className="flex-1" data-testid="button-preview">
                  <Eye className="mr-2 h-4 w-4" />
                  Preview
                </Button>
                <Button onClick={handleSubmit} className="flex-1" data-testid="button-publish">
                  Publish Slip
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
