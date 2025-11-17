import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface KPICardProps {
  title: string;
  value: string | number;
  change: string;
  icon: LucideIcon;
  trend: "up" | "down";
}

export function KPICard({ title, value, change, icon: Icon, trend }: KPICardProps) {
  return (
    <Card className="card-3d p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <h3 className="text-3xl font-bold mt-2 text-foreground">{value}</h3>
          <p className={`text-sm mt-2 font-medium ${trend === "up" ? "text-success" : "text-destructive"}`}>
            {trend === "up" ? "↑" : "↓"} {change}
          </p>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
          trend === "up" ? "bg-success/10" : "bg-destructive/10"
        }`}>
          <Icon className={`w-6 h-6 ${trend === "up" ? "text-success" : "text-destructive"}`} />
        </div>
      </div>
    </Card>
  );
}
