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
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import SportIcon, { SportType } from "@/components/SportIcon";
import { Plus, Trash2, Eye, ChevronUp, ChevronDown } from "lucide-react";
import { GiSoccerBall, GiTennisBall, GiBasketballBall, GiBaseballBat, GiAmericanFootballBall, GiHockey } from "react-icons/gi";

interface BetLeg {
  id: string;
  sport: SportType;
  event: string;
  selection: string;
  odds: number;
}

interface Team {
  name: string;
  logo: string;
  abbr: string;
}

interface Game {
  id: string;
  date: string;
  time: string;
  homeTeam: Team;
  awayTeam: Team;
  homeOdds: number;
  drawOdds: number | null;
  awayOdds: number;
  additionalBets: number;
}

interface Championship {
  id: string;
  name: string;
  sport: SportType;
  games: Game[];
}

// Mock data for championships
const mockChampionships: Championship[] = [
  {
    id: "premier-league",
    name: "Premier League",
    sport: "soccer",
    games: [
      {
        id: "1",
        date: "November 1, 2025",
        time: "Sat, Nov 01 7:00 PM",
        homeTeam: { name: "Brighton & Hove Albion FC", logo: "https://crests.football-data.org/397.png", abbr: "BHA" },
        awayTeam: { name: "Leeds United", logo: "https://crests.football-data.org/341.png", abbr: "LEE" },
        homeOdds: 1.88,
        drawOdds: 3.80,
        awayOdds: 4.10,
        additionalBets: 111,
      },
      {
        id: "2",
        date: "November 1, 2025",
        time: "Sat, Nov 01 7:00 PM",
        homeTeam: { name: "Burnley FC", logo: "https://crests.football-data.org/328.png", abbr: "BUR" },
        awayTeam: { name: "Arsenal FC", logo: "https://crests.football-data.org/57.png", abbr: "ARS" },
        homeOdds: 11.00,
        drawOdds: 5.80,
        awayOdds: 1.29,
        additionalBets: 111,
      },
      {
        id: "3",
        date: "November 1, 2025",
        time: "Sat, Nov 01 7:00 PM",
        homeTeam: { name: "Crystal Palace FC", logo: "https://crests.football-data.org/354.png", abbr: "CRY" },
        awayTeam: { name: "Brentford FC", logo: "https://crests.football-data.org/402.png", abbr: "BRE" },
        homeOdds: 1.94,
        drawOdds: 3.75,
        awayOdds: 3.90,
        additionalBets: 111,
      },
      {
        id: "4",
        date: "November 1, 2025",
        time: "Sat, Nov 01 9:00 PM",
        homeTeam: { name: "Manchester United", logo: "https://crests.football-data.org/66.png", abbr: "MUN" },
        awayTeam: { name: "Chelsea FC", logo: "https://crests.football-data.org/61.png", abbr: "CHE" },
        homeOdds: 2.15,
        drawOdds: 3.45,
        awayOdds: 3.25,
        additionalBets: 118,
      },
      {
        id: "5",
        date: "November 2, 2025",
        time: "Sun, Nov 02 12:30 PM",
        homeTeam: { name: "Liverpool FC", logo: "https://crests.football-data.org/64.png", abbr: "LIV" },
        awayTeam: { name: "Manchester City", logo: "https://crests.football-data.org/65.png", abbr: "MCI" },
        homeOdds: 2.45,
        drawOdds: 3.60,
        awayOdds: 2.75,
        additionalBets: 132,
      },
      {
        id: "6",
        date: "November 2, 2025",
        time: "Sun, Nov 02 3:00 PM",
        homeTeam: { name: "Tottenham Hotspur", logo: "https://crests.football-data.org/73.png", abbr: "TOT" },
        awayTeam: { name: "Aston Villa", logo: "https://crests.football-data.org/58.png", abbr: "AVL" },
        homeOdds: 1.72,
        drawOdds: 3.85,
        awayOdds: 4.80,
        additionalBets: 105,
      },
      {
        id: "7",
        date: "November 2, 2025",
        time: "Sun, Nov 02 3:00 PM",
        homeTeam: { name: "Newcastle United", logo: "https://crests.football-data.org/67.png", abbr: "NEW" },
        awayTeam: { name: "West Ham United", logo: "https://crests.football-data.org/563.png", abbr: "WHU" },
        homeOdds: 1.95,
        drawOdds: 3.55,
        awayOdds: 3.95,
        additionalBets: 98,
      },
      {
        id: "8",
        date: "November 2, 2025",
        time: "Sun, Nov 02 5:30 PM",
        homeTeam: { name: "Everton FC", logo: "https://crests.football-data.org/62.png", abbr: "EVE" },
        awayTeam: { name: "Southampton FC", logo: "https://crests.football-data.org/340.png", abbr: "SOU" },
        homeOdds: 1.65,
        drawOdds: 3.95,
        awayOdds: 5.20,
        additionalBets: 92,
      },
      {
        id: "9",
        date: "November 3, 2025",
        time: "Mon, Nov 03 8:00 PM",
        homeTeam: { name: "Wolverhampton Wanderers", logo: "https://crests.football-data.org/76.png", abbr: "WOL" },
        awayTeam: { name: "Fulham FC", logo: "https://crests.football-data.org/63.png", abbr: "FUL" },
        homeOdds: 2.05,
        drawOdds: 3.50,
        awayOdds: 3.65,
        additionalBets: 89,
      },
      {
        id: "10",
        date: "November 3, 2025",
        time: "Mon, Nov 03 8:00 PM",
        homeTeam: { name: "Nottingham Forest", logo: "https://crests.football-data.org/351.png", abbr: "NOT" },
        awayTeam: { name: "Leicester City", logo: "https://crests.football-data.org/338.png", abbr: "LEI" },
        homeOdds: 2.20,
        drawOdds: 3.40,
        awayOdds: 3.30,
        additionalBets: 95,
      },
      {
        id: "11",
        date: "November 8, 2025",
        time: "Sat, Nov 08 12:30 PM",
        homeTeam: { name: "Arsenal FC", logo: "https://crests.football-data.org/57.png", abbr: "ARS" },
        awayTeam: { name: "Newcastle United", logo: "https://crests.football-data.org/67.png", abbr: "NEW" },
        homeOdds: 1.55,
        drawOdds: 4.10,
        awayOdds: 5.75,
        additionalBets: 115,
      },
      {
        id: "12",
        date: "November 8, 2025",
        time: "Sat, Nov 08 3:00 PM",
        homeTeam: { name: "Chelsea FC", logo: "https://crests.football-data.org/61.png", abbr: "CHE" },
        awayTeam: { name: "Liverpool FC", logo: "https://crests.football-data.org/64.png", abbr: "LIV" },
        homeOdds: 2.85,
        drawOdds: 3.50,
        awayOdds: 2.50,
        additionalBets: 128,
      },
      {
        id: "13",
        date: "November 8, 2025",
        time: "Sat, Nov 08 5:30 PM",
        homeTeam: { name: "Manchester City", logo: "https://crests.football-data.org/65.png", abbr: "MCI" },
        awayTeam: { name: "Tottenham Hotspur", logo: "https://crests.football-data.org/73.png", abbr: "TOT" },
        homeOdds: 1.45,
        drawOdds: 4.50,
        awayOdds: 6.50,
        additionalBets: 135,
      },
      {
        id: "14",
        date: "November 9, 2025",
        time: "Sun, Nov 09 2:00 PM",
        homeTeam: { name: "West Ham United", logo: "https://crests.football-data.org/563.png", abbr: "WHU" },
        awayTeam: { name: "Everton FC", logo: "https://crests.football-data.org/62.png", abbr: "EVE" },
        homeOdds: 2.10,
        drawOdds: 3.45,
        awayOdds: 3.50,
        additionalBets: 87,
      },
      {
        id: "15",
        date: "November 9, 2025",
        time: "Sun, Nov 09 4:30 PM",
        homeTeam: { name: "Brentford FC", logo: "https://crests.football-data.org/402.png", abbr: "BRE" },
        awayTeam: { name: "Brighton & Hove Albion FC", logo: "https://crests.football-data.org/397.png", abbr: "BHA" },
        homeOdds: 2.25,
        drawOdds: 3.55,
        awayOdds: 3.15,
        additionalBets: 102,
      },
    ],
  },
  {
    id: "la-liga",
    name: "La Liga",
    sport: "soccer",
    games: [
      {
        id: "pl-1",
        date: "November 2, 2025",
        time: "Sun, Nov 02 3:00 PM",
        homeTeam: { name: "Real Madrid", logo: "https://crests.football-data.org/86.png", abbr: "RMA" },
        awayTeam: { name: "Barcelona", logo: "https://crests.football-data.org/81.png", abbr: "BAR" },
        homeOdds: 2.10,
        drawOdds: 3.40,
        awayOdds: 3.50,
        additionalBets: 125,
      },
      {
        id: "pl-2",
        date: "November 2, 2025",
        time: "Sun, Nov 02 5:30 PM",
        homeTeam: { name: "Atlético Madrid", logo: "https://crests.football-data.org/78.png", abbr: "ATM" },
        awayTeam: { name: "Sevilla FC", logo: "https://crests.football-data.org/559.png", abbr: "SEV" },
        homeOdds: 1.85,
        drawOdds: 3.65,
        awayOdds: 4.20,
        additionalBets: 108,
      },
      {
        id: "pl-3",
        date: "November 3, 2025",
        time: "Mon, Nov 03 6:00 PM",
        homeTeam: { name: "Valencia CF", logo: "https://crests.football-data.org/94.png", abbr: "VAL" },
        awayTeam: { name: "Villarreal CF", logo: "https://crests.football-data.org/94.png", abbr: "VIL" },
        homeOdds: 2.30,
        drawOdds: 3.35,
        awayOdds: 3.10,
        additionalBets: 95,
      },
    ],
  },
  {
    id: "nba",
    name: "NBA",
    sport: "basketball",
    games: [
      {
        id: "nba-1",
        date: "November 1, 2025",
        time: "Sat, Nov 01 8:00 PM",
        homeTeam: { name: "Los Angeles Lakers", logo: "https://cdn.nba.com/logos/nba/1610612747/global/L/logo.svg", abbr: "LAL" },
        awayTeam: { name: "Golden State Warriors", logo: "https://cdn.nba.com/logos/nba/1610612744/global/L/logo.svg", abbr: "GSW" },
        homeOdds: 1.90,
        drawOdds: null,
        awayOdds: 1.95,
        additionalBets: 98,
      },
      {
        id: "nba-2",
        date: "November 1, 2025",
        time: "Sat, Nov 01 10:00 PM",
        homeTeam: { name: "Boston Celtics", logo: "https://cdn.nba.com/logos/nba/1610612738/global/L/logo.svg", abbr: "BOS" },
        awayTeam: { name: "Miami Heat", logo: "https://cdn.nba.com/logos/nba/1610612748/global/L/logo.svg", abbr: "MIA" },
        homeOdds: 1.75,
        drawOdds: null,
        awayOdds: 2.10,
        additionalBets: 105,
      },
    ],
  },
];

export default function CreateSlip() {
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [insight, setInsight] = useState("");
  const [legs, setLegs] = useState<BetLeg[]>([]);
  const [selectedChampionship, setSelectedChampionship] = useState<Championship>(mockChampionships[0]);
  const [isChampionshipExpanded, setIsChampionshipExpanded] = useState(true);
  const [visibleGamesCount, setVisibleGamesCount] = useState<Record<string, number>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getVisibleGamesCount = (championshipId: string): number => {
    return visibleGamesCount[championshipId] || 12;
  };

  const handleLoadMore = (championshipId: string, totalGames: number) => {
    setVisibleGamesCount({
      ...visibleGamesCount,
      [championshipId]: totalGames,
    });
  };

  const handleOddsClick = (game: Game, selection: 'home' | 'draw' | 'away', odds: number) => {
    const selectionText = selection === 'home' 
      ? `${game.homeTeam.name} to win` 
      : selection === 'draw' 
      ? 'Draw' 
      : `${game.awayTeam.name} to win`;

    const leg: BetLeg = {
      id: Date.now().toString(),
      sport: selectedChampionship.sport,
      event: `${game.homeTeam.name} vs ${game.awayTeam.name}`,
      selection: selectionText,
      odds: odds,
    };

    setLegs([...legs, leg]);
    toast({ 
      title: "Bet Added", 
      description: `${selectionText} (${odds}x)` 
    });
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
            
            <Accordion type="multiple" defaultValue={["soccer"]} className="space-y-1">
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
                    <button 
                      className={`w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2 ${selectedChampionship.id === 'premier-league' ? 'bg-accent' : ''}`}
                      onClick={() => setSelectedChampionship(mockChampionships[0])}
                      data-testid="button-premier-league"
                    >
                      Premier League
                    </button>
                    <button 
                      className={`w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2 ${selectedChampionship.id === 'la-liga' ? 'bg-accent' : ''}`}
                      onClick={() => setSelectedChampionship(mockChampionships[1])}
                      data-testid="button-la-liga"
                    >
                      La Liga
                    </button>
                    <button 
                      className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" 
                      data-testid="button-champions-league"
                    >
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
                    <button 
                      className={`w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2 ${selectedChampionship.id === 'nba' ? 'bg-accent' : ''}`}
                      onClick={() => setSelectedChampionship(mockChampionships[2])}
                      data-testid="button-nba"
                    >
                      NBA
                    </button>
                    <button 
                      className="w-full text-left py-2 px-3 rounded-md text-sm hover-elevate active-elevate-2" 
                      data-testid="button-euroleague"
                    >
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
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">Create Bet Slip</h1>
                <p className="text-muted-foreground">
                  Share your betting predictions and earn from successful tips
                </p>
              </div>

              {/* Championship & Games Selection */}
              <Card>
                <CardContent className="p-0">
                  {/* Championship Header */}
                  <div 
                    className="flex items-center justify-between p-4 border-b cursor-pointer hover-elevate"
                    onClick={() => setIsChampionshipExpanded(!isChampionshipExpanded)}
                    data-testid="button-championship-header"
                  >
                    <h2 className="text-xl font-semibold">{selectedChampionship.name}</h2>
                    {isChampionshipExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </div>

                  {isChampionshipExpanded && (
                    <div className="divide-y">
                      {/* Group games by date */}
                      {Object.entries(
                        selectedChampionship.games
                          .slice(0, getVisibleGamesCount(selectedChampionship.id))
                          .reduce((acc, game) => {
                            if (!acc[game.date]) acc[game.date] = [];
                            acc[game.date].push(game);
                            return acc;
                          }, {} as Record<string, Game[]>)
                      ).map(([date, games]) => (
                        <div key={date} className="space-y-3 p-4">
                          <h3 className="text-sm font-medium text-muted-foreground">{date}</h3>
                          
                          {games.map((game) => (
                            <div 
                              key={game.id} 
                              className="pb-3"
                              data-testid={`game-${game.id}`}
                            >
                              <div className="flex items-start justify-between gap-6">
                                {/* Left side - Time and Teams */}
                                <div className="flex-1 space-y-2">
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <span>{game.time}</span>
                                  </div>
                                  
                                  {/* Home Team */}
                                  <div className="flex items-center gap-2">
                                    <Avatar className="h-6 w-6">
                                      <AvatarImage src={game.homeTeam.logo} alt={game.homeTeam.name} />
                                      <AvatarFallback className="text-xs">
                                        {game.homeTeam.abbr}
                                      </AvatarFallback>
                                    </Avatar>
                                    <span className="text-sm font-medium">{game.homeTeam.name}</span>
                                  </div>
                                  
                                  {/* Away Team */}
                                  <div className="flex items-center gap-2">
                                    <Avatar className="h-6 w-6">
                                      <AvatarImage src={game.awayTeam.logo} alt={game.awayTeam.name} />
                                      <AvatarFallback className="text-xs">
                                        {game.awayTeam.abbr}
                                      </AvatarFallback>
                                    </Avatar>
                                    <span className="text-sm font-medium">{game.awayTeam.name}</span>
                                  </div>
                                </div>

                                {/* Right side - Odds buttons with 1x2 label above Draw */}
                                <div className="flex items-end gap-2">
                                  {/* Home Win */}
                                  <div className="flex flex-col gap-2">
                                    <div className="h-4"></div>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="w-[110px] flex flex-col items-center gap-1 h-auto py-2 px-2"
                                      onClick={() => handleOddsClick(game, 'home', game.homeOdds)}
                                      data-testid={`button-odds-home-${game.id}`}
                                    >
                                      <span className="text-xs text-muted-foreground truncate w-full text-center">{game.homeTeam.name}</span>
                                      <span className="text-sm font-semibold text-primary">{game.homeOdds.toFixed(2)}</span>
                                    </Button>
                                  </div>

                                  {/* Draw (if applicable) with 1x2 label above */}
                                  {game.drawOdds && (
                                    <div className="flex flex-col items-center gap-2">
                                      <div className="text-xs text-muted-foreground h-4 flex items-center">1x2</div>
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        className="w-[110px] flex flex-col items-center gap-1 h-auto py-2 px-2"
                                        onClick={() => handleOddsClick(game, 'draw', game.drawOdds!)}
                                        data-testid={`button-odds-draw-${game.id}`}
                                      >
                                        <span className="text-xs text-muted-foreground">Draw</span>
                                        <span className="text-sm font-semibold text-primary">{game.drawOdds.toFixed(2)}</span>
                                      </Button>
                                    </div>
                                  )}

                                  {/* Away Win */}
                                  <div className="flex flex-col gap-2">
                                    <div className="h-4"></div>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="w-[110px] flex flex-col items-center gap-1 h-auto py-2 px-2"
                                      onClick={() => handleOddsClick(game, 'away', game.awayOdds)}
                                      data-testid={`button-odds-away-${game.id}`}
                                    >
                                      <span className="text-xs text-muted-foreground truncate w-full text-center">{game.awayTeam.name}</span>
                                      <span className="text-sm font-semibold text-primary">{game.awayOdds.toFixed(2)}</span>
                                    </Button>
                                  </div>

                                  {/* Additional Bets Indicator */}
                                  <Badge variant="secondary" className="mb-2">
                                    +{game.additionalBets}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                      
                      {/* Load More Button */}
                      {getVisibleGamesCount(selectedChampionship.id) < selectedChampionship.games.length && (
                        <div className="p-4 flex justify-center">
                          <Button
                            variant="outline"
                            onClick={() => handleLoadMore(selectedChampionship.id, selectedChampionship.games.length)}
                            data-testid="button-load-more"
                          >
                            Load More ({selectedChampionship.games.length - getVisibleGamesCount(selectedChampionship.id)} more games)
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Current Bet Slip */}
              {legs.length > 0 && (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-semibold">Your Bet Slip ({legs.length})</h2>
                      <Badge variant="secondary" className="text-sm">
                        Combined Odds: {calculateCombinedOdds().toFixed(2)}x
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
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
                  </CardContent>
                </Card>
              )}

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
