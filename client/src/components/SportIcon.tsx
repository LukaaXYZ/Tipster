import { LucideIcon } from "lucide-react";
import { SiNba, SiPremierleague, SiMlb, SiNhl } from "react-icons/si";

export type SportType = "basketball" | "football" | "soccer" | "hockey" | "baseball" | "tennis";

const sportConfig: Record<SportType, { icon: any; label: string; color: string }> = {
  basketball: { icon: SiNba, label: "Basketball", color: "text-orange-500" },
  football: { icon: SiNba, label: "Football", color: "text-blue-600" },
  soccer: { icon: SiPremierleague, label: "Soccer", color: "text-purple-600" },
  hockey: { icon: SiNhl, label: "Hockey", color: "text-red-500" },
  baseball: { icon: SiMlb, label: "Baseball", color: "text-blue-500" },
  tennis: { icon: SiPremierleague, label: "Tennis", color: "text-green-600" },
};

interface SportIconProps {
  sport: SportType;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export default function SportIcon({ sport, size = "md", showLabel = false }: SportIconProps) {
  const config = sportConfig[sport];
  const Icon = config.icon;
  
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  };

  return (
    <div className="flex items-center gap-2">
      <Icon className={`${sizeClasses[size]} ${config.color}`} />
      {showLabel && <span className="text-sm text-muted-foreground">{config.label}</span>}
    </div>
  );
}
