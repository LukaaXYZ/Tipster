import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, X } from "lucide-react";
import SportIcon, { SportType } from "./SportIcon";
import { useState } from "react";

const SPORTS: SportType[] = ["basketball", "football", "soccer", "hockey", "baseball", "tennis"];

interface FilterBarProps {
  onFilterChange?: (filters: any) => void;
}

export default function FilterBar({ onFilterChange }: FilterBarProps) {
  const [selectedSports, setSelectedSports] = useState<SportType[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "odds" | "popular">("newest");

  const toggleSport = (sport: SportType) => {
    const updated = selectedSports.includes(sport)
      ? selectedSports.filter(s => s !== sport)
      : [...selectedSports, sport];
    setSelectedSports(updated);
    onFilterChange?.({ sports: updated, search: searchQuery, sort: sortBy });
  };

  const resetFilters = () => {
    setSelectedSports([]);
    setSearchQuery("");
    setSortBy("newest");
    onFilterChange?.({ sports: [], search: "", sort: "newest" });
  };

  return (
    <div className="sticky top-16 z-40 bg-background/95 backdrop-blur border-b">
      <div className="container mx-auto px-4 py-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search bet slips..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                onFilterChange?.({ sports: selectedSports, search: e.target.value, sort: sortBy });
              }}
              data-testid="input-search"
            />
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={sortBy === "newest" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setSortBy("newest");
                onFilterChange?.({ sports: selectedSports, search: searchQuery, sort: "newest" });
              }}
              data-testid="button-sort-newest"
            >
              Newest
            </Button>
            <Button
              variant={sortBy === "odds" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setSortBy("odds");
                onFilterChange?.({ sports: selectedSports, search: searchQuery, sort: "odds" });
              }}
              data-testid="button-sort-odds"
            >
              Highest Odds
            </Button>
            <Button
              variant={sortBy === "popular" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setSortBy("popular");
                onFilterChange?.({ sports: selectedSports, search: searchQuery, sort: "popular" });
              }}
              data-testid="button-sort-popular"
            >
              Popular
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Sport:</span>
          {SPORTS.map((sport) => (
            <Button
              key={sport}
              variant={selectedSports.includes(sport) ? "default" : "outline"}
              size="sm"
              onClick={() => toggleSport(sport)}
              className="gap-2"
              data-testid={`button-filter-${sport}`}
            >
              <SportIcon sport={sport} size="sm" />
              <span className="capitalize">{sport}</span>
            </Button>
          ))}
          
          {(selectedSports.length > 0 || searchQuery) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="gap-1"
              data-testid="button-reset-filters"
            >
              <X className="h-4 w-4" />
              Reset
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
