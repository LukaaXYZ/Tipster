import StatCard from '../StatCard';
import { TrendingUp } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="max-w-sm">
      <StatCard
        title="Total Earnings"
        value="$1,234"
        icon={TrendingUp}
        description="This month"
        trend={{ value: 12, positive: true }}
      />
    </div>
  );
}
