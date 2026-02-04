import { TrendingUp, TrendingDown, DollarSign, Target } from "lucide-react";

interface KPIStripProps {
  investment: number;
}

const KPIStrip = ({ investment }: KPIStripProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const kpis = [
    {
      label: "Profit Growth Target",
      value: "+15%",
      icon: TrendingUp,
      color: "neon-green",
      glow: "glow-green",
      trend: "increase",
    },
    {
      label: "CTC Reduction",
      value: "−2%",
      icon: TrendingDown,
      color: "neon-orange",
      glow: "glow-orange",
      trend: "decrease",
    },
    {
      label: "Total Investment",
      value: formatCurrency(investment),
      icon: DollarSign,
      color: "neon-cyan",
      glow: "glow-cyan",
      trend: "neutral",
    },
    {
      label: "Overall Confidence",
      value: "86%",
      icon: Target,
      color: "neon-purple",
      glow: "glow-purple",
      trend: "neutral",
    },
  ];

  return (
    <div className="w-full px-6 py-4">
      <div className="grid grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <div
            key={kpi.label}
            className={`kpi-card rounded-xl p-5 ${kpi.glow} animate-fade-in-up`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg bg-${kpi.color}/10 flex items-center justify-center`}>
                <kpi.icon className={`w-5 h-5 text-${kpi.color}`} />
              </div>
              {kpi.trend === "increase" && (
                <span className="text-xs px-2 py-1 rounded-full bg-neon-green/10 text-neon-green">
                  ↑ On Track
                </span>
              )}
              {kpi.trend === "decrease" && (
                <span className="text-xs px-2 py-1 rounded-full bg-neon-orange/10 text-neon-orange">
                  ↓ Optimizing
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              {kpi.label}
            </p>
            <p className={`font-mono-nums text-3xl font-bold text-${kpi.color}`}>
              {kpi.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KPIStrip;
