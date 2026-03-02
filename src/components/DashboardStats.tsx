import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboard } from "@/hooks/userDashboars";
import { AlertTriangle, ShieldAlert, Activity, Flag } from "lucide-react";

const stats = [
  { key: "total_transactions" as const, label: "Total Transactions", icon: Activity },
  { key: "flagged_transactions" as const, label: "Flagged Transactions", icon: Flag },
  { key: "high_risk" as const, label: "High Risk", icon: ShieldAlert },
  { key: "suspicious" as const, label: "Suspicious", icon: AlertTriangle },
];

export const DashboardStats = () => {
  const { data, isLoading } = useDashboard();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map(({ key, label, icon: Icon }) => (
        <Card key={key}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{label}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <p className="text-2xl font-bold">{data?.[key] ?? 0}</p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
