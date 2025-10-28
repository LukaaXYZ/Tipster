import BetSlipCard from '../BetSlipCard';

export default function BetSlipCardExample() {
  const mockSlip = {
    id: "1",
    title: "Lakers & Chiefs Parlay Win",
    sports: ["basketball" as const, "football" as const],
    odds: 5.2,
    price: 10,
    potentialPayout: 52,
    creator: {
      username: "ProTipster",
      winRate: 68,
      rating: 4.8,
    },
    legsCount: 2,
    isTrending: true,
    salesCount: 25,
    matchups: [
      { event: "Los Angeles Lakers vs Golden State Warriors", league: "NBA" },
      { event: "Kansas City Chiefs vs Denver Broncos", league: "NFL" },
    ],
  };

  return (
    <div className="max-w-sm">
      <BetSlipCard slip={mockSlip} variant="trending" />
    </div>
  );
}
