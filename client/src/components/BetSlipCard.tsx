import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import SportIcon, { SportType } from "./SportIcon";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "wouter";

export interface BetSlip {
  id: string;
  title: string;
  sports: SportType[];
  odds: number;
  price: number;
  potentialPayout: number;
  creator: {
    username: string;
    winRate: number;
    rating: number;
  };
  legsCount: number;
  startsIn?: string;
}

interface BetSlipCardProps {
  slip: BetSlip;
}

export default function BetSlipCard({ slip }: BetSlipCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-slip-${slip.id}`}>
      <CardHeader className="space-y-3 pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex gap-1.5">
            {slip.sports.map((sport, idx) => (
              <SportIcon key={idx} sport={sport} size="sm" />
            ))}
          </div>
          <Badge variant="secondary" className="text-xs">
            {slip.legsCount}-leg parlay
          </Badge>
        </div>
        <h3 className="font-semibold text-base leading-tight" data-testid={`text-slip-title-${slip.id}`}>
          {slip.title}
        </h3>
      </CardHeader>

      <CardContent className="space-y-4 pb-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Odds</p>
            <p className="text-2xl font-bold text-primary" data-testid={`text-odds-${slip.id}`}>
              {slip.odds}x
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Potential</p>
            <p className="text-lg font-semibold" data-testid={`text-payout-${slip.id}`}>
              ${slip.price} → ${slip.potentialPayout}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs bg-primary text-primary-foreground">
              {slip.creator.username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate" data-testid={`text-creator-${slip.id}`}>
              {slip.creator.username}
            </p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
              <span>{slip.creator.rating}</span>
              <span>•</span>
              <span>{slip.creator.winRate}% win rate</span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2 pt-0">
        <div>
          <p className="text-lg font-bold" data-testid={`text-price-${slip.id}`}>${slip.price}</p>
          <p className="text-xs text-muted-foreground">Only pay on win</p>
        </div>
        <Link href={`/slip/${slip.id}`}>
          <Button data-testid={`button-view-${slip.id}`}>
            View Details
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
