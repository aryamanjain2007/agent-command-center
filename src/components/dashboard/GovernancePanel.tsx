import { Shield, CheckCircle2, FileCheck, History, Lock, AlertTriangle } from "lucide-react";

const GovernancePanel = () => {
  const checks = [
    { label: "Compliance Review", status: "passed", icon: FileCheck },
    { label: "Risk Assessment", status: "passed", icon: AlertTriangle },
    { label: "Budget Approval", status: "passed", icon: CheckCircle2 },
    { label: "Legal Review", status: "passed", icon: Lock },
    { label: "Audit Trail", status: "available", icon: History },
  ];

  return (
    <div className="glass-panel rounded-xl p-5 glow-purple h-full">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-lg bg-neon-purple/10 flex items-center justify-center">
          <Shield className="w-5 h-5 text-neon-purple" />
        </div>
        <div>
          <h3 className="font-bold">Governance & Safety</h3>
          <p className="text-xs text-muted-foreground">Enterprise controls</p>
        </div>
      </div>

      {/* Confidence Gauge */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground uppercase tracking-wider">
            Overall Confidence
          </span>
          <span className="font-mono-nums text-lg font-bold text-neon-purple">
            86%
          </span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan rounded-full transition-all duration-1000"
            style={{ width: "86%" }}
          />
        </div>
      </div>

      {/* Checks */}
      <div className="space-y-3">
        {checks.map((check) => (
          <div
            key={check.label}
            className="flex items-center gap-3 p-3 rounded-lg glass-panel"
          >
            <check.icon
              className={`w-4 h-4 ${
                check.status === "passed"
                  ? "text-neon-green"
                  : "text-neon-cyan"
              }`}
            />
            <span className="text-sm flex-1">{check.label}</span>
            <span
              className={`text-xs px-2 py-0.5 rounded ${
                check.status === "passed"
                  ? "bg-neon-green/10 text-neon-green"
                  : "bg-neon-cyan/10 text-neon-cyan"
              }`}
            >
              {check.status === "passed" ? "✓ Passed" : "Available"}
            </span>
          </div>
        ))}
      </div>

      {/* Trust Badge */}
      <div className="mt-5 p-4 rounded-lg bg-gradient-to-br from-neon-green/10 to-neon-cyan/5 border border-neon-green/20">
        <div className="flex items-center gap-2 mb-2">
          <CheckCircle2 className="w-5 h-5 text-neon-green" />
          <span className="font-semibold text-sm">Enterprise Ready</span>
        </div>
        <p className="text-xs text-muted-foreground">
          All governance checks passed. Full audit trail available for regulatory compliance.
        </p>
      </div>
    </div>
  );
};

export default GovernancePanel;
