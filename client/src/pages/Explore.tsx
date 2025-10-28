import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FilterBar from "@/components/FilterBar";
import BetSlipCard, { BetSlip } from "@/components/BetSlipCard";

const mockSlips: BetSlip[] = [
  {
    id: "1",
    title: "Lakers & Chiefs Parlay Win",
    sports: ["basketball", "football"],
    odds: 5.2,
    price: 10,
    potentialPayout: 52,
    creator: { username: "ProTipster", winRate: 68, rating: 4.8 },
    legsCount: 2,
    startsIn: "2h 15m",
  },
  {
    id: "2",
    title: "Premier League Treble",
    sports: ["soccer"],
    odds: 7.5,
    price: 15,
    potentialPayout: 112,
    creator: { username: "SoccerGuru", winRate: 72, rating: 4.9 },
    legsCount: 3,
    startsIn: "5h 30m",
  },
  {
    id: "3",
    title: "NBA Total Points Over",
    sports: ["basketball"],
    odds: 3.2,
    price: 8,
    potentialPayout: 25,
    creator: { username: "BetMaster", winRate: 65, rating: 4.7 },
    legsCount: 1,
    startsIn: "1h 45m",
  },
  {
    id: "4",
    title: "NHL Multi-Game Parlay",
    sports: ["hockey"],
    odds: 6.8,
    price: 12,
    potentialPayout: 81,
    creator: { username: "IceKing", winRate: 70, rating: 4.8 },
    legsCount: 4,
    startsIn: "3h 20m",
  },
  {
    id: "5",
    title: "Baseball Run Line Special",
    sports: ["baseball"],
    odds: 4.5,
    price: 10,
    potentialPayout: 45,
    creator: { username: "DiamondAce", winRate: 63, rating: 4.6 },
    legsCount: 2,
    startsIn: "4h 10m",
  },
  {
    id: "6",
    title: "Multi-Sport Weekend Parlay",
    sports: ["football", "basketball", "soccer"],
    odds: 12.5,
    price: 20,
    potentialPayout: 250,
    creator: { username: "AllSportsPro", winRate: 75, rating: 5.0 },
    legsCount: 5,
    startsIn: "1d 2h",
  },
];

export default function Explore() {
  const [filteredSlips, setFilteredSlips] = useState(mockSlips);

  const handleFilterChange = (filters: any) => {
    console.log("Filters applied:", filters);
    let filtered = [...mockSlips];
    
    if (filters.sports?.length > 0) {
      filtered = filtered.filter(slip => 
        slip.sports.some(sport => filters.sports.includes(sport))
      );
    }
    
    if (filters.search) {
      filtered = filtered.filter(slip =>
        slip.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    
    if (filters.sort === "odds") {
      filtered.sort((a, b) => b.odds - a.odds);
    } else if (filters.sort === "popular") {
      filtered.sort((a, b) => b.creator.rating - a.creator.rating);
    }
    
    setFilteredSlips(filtered);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <FilterBar onFilterChange={handleFilterChange} />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Explore Bet Slips</h1>
          <p className="text-muted-foreground">
            Browse {filteredSlips.length} available betting tips from top tipsters
          </p>
        </div>
        
        {filteredSlips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSlips.map((slip) => (
              <BetSlipCard key={slip.id} slip={slip} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground mb-4">
              No slips found matching your filters
            </p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your filters or check back later
            </p>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}
