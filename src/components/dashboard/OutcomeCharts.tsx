import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { TrendingUp, Percent, Activity } from "lucide-react";

const OutcomeCharts = () => {
  const profitData = [
    { week: "W1", actual: 0, projected: 1.2 },
    { week: "W2", actual: 1.8, projected: 2.5 },
    { week: "W3", actual: 3.2, projected: 3.8 },
    { week: "W4", actual: 4.5, projected: 5.2 },
    { week: "W5", actual: 5.8, projected: 6.5 },
    { week: "W6", actual: 7.2, projected: 7.8 },
    { week: "W7", actual: null, projected: 9.2 },
    { week: "W8", actual: null, projected: 10.5 },
    { week: "W9", actual: null, projected: 11.8 },
    { week: "W10", actual: null, projected: 13.2 },
    { week: "W11", actual: null, projected: 14.2 },
    { week: "W12", actual: null, projected: 15 },
  ];

  const ctcData = [
    { week: "W1", actual: 100, projected: 99.8 },
    { week: "W2", actual: 99.5, projected: 99.5 },
    { week: "W3", actual: 99.2, projected: 99.2 },
    { week: "W4", actual: 98.9, projected: 99 },
    { week: "W5", actual: 98.6, projected: 98.7 },
    { week: "W6", actual: 98.4, projected: 98.5 },
    { week: "W7", actual: null, projected: 98.2 },
    { week: "W8", actual: null, projected: 98.1 },
    { week: "W9", actual: null, projected: 98.0 },
    { week: "W10", actual: null, projected: 98.0 },
    { week: "W11", actual: null, projected: 98.0 },
    { week: "W12", actual: null, projected: 98.0 },
  ];

  const metrics = [
    { label: "Profit Margin", value: "24.8%", change: "+2.3%", trend: "up" },
    { label: "CTC Ratio", value: "18.2%", change: "-0.8%", trend: "down" },
    { label: "Op. Efficiency", value: "92.4%", change: "+4.1%", trend: "up" },
  ];

  return (
    <div className="w-full px-6 py-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold">Projected Outcomes</h3>
          <p className="text-xs text-muted-foreground">
            Real-time tracking vs. projections
          </p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Profit Growth Chart */}
        <div className="col-span-5 glass-panel rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-neon-green" />
            <span className="text-sm font-semibold">Profit Growth Trajectory</span>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={profitData}>
                <defs>
                  <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(145, 80%, 42%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(145, 80%, 42%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
                <XAxis
                  dataKey="week"
                  stroke="hsl(215, 20%, 55%)"
                  fontSize={10}
                  tickLine={false}
                />
                <YAxis
                  stroke="hsl(215, 20%, 55%)"
                  fontSize={10}
                  tickLine={false}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(222, 47%, 11%)",
                    border: "1px solid hsl(222, 30%, 22%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="projected"
                  stroke="hsl(145, 80%, 42%)"
                  strokeWidth={2}
                  fill="url(#profitGradient)"
                  strokeDasharray="5 5"
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="hsl(145, 80%, 42%)"
                  strokeWidth={3}
                  dot={{ fill: "hsl(145, 80%, 42%)", strokeWidth: 0, r: 4 }}
                  connectNulls={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CTC Cost Trend */}
        <div className="col-span-5 glass-panel rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Percent className="w-4 h-4 text-neon-orange" />
            <span className="text-sm font-semibold">CTC Cost Trend</span>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ctcData}>
                <defs>
                  <linearGradient id="ctcGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(25, 95%, 53%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(25, 95%, 53%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
                <XAxis
                  dataKey="week"
                  stroke="hsl(215, 20%, 55%)"
                  fontSize={10}
                  tickLine={false}
                />
                <YAxis
                  stroke="hsl(215, 20%, 55%)"
                  fontSize={10}
                  tickLine={false}
                  domain={[97.5, 100.5]}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(222, 47%, 11%)",
                    border: "1px solid hsl(222, 30%, 22%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="projected"
                  stroke="hsl(25, 95%, 53%)"
                  strokeWidth={2}
                  fill="url(#ctcGradient)"
                  strokeDasharray="5 5"
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="hsl(25, 95%, 53%)"
                  strokeWidth={3}
                  dot={{ fill: "hsl(25, 95%, 53%)", strokeWidth: 0, r: 4 }}
                  connectNulls={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="col-span-2 space-y-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="glass-panel rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-3.5 h-3.5 text-neon-cyan" />
                <span className="text-xs text-muted-foreground">{metric.label}</span>
              </div>
              <div className="flex items-end justify-between">
                <span className="font-mono-nums text-xl font-bold">{metric.value}</span>
                <span
                  className={`text-xs ${
                    metric.trend === "up" ? "text-neon-green" : "text-neon-orange"
                  }`}
                >
                  {metric.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OutcomeCharts;
