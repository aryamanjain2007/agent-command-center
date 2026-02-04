import { Briefcase, Megaphone, Wallet, Settings2, Headphones, Users } from "lucide-react";
import AgentCard from "./AgentCard";

const AgentGrid = () => {
  const agents = [
    {
      name: "Sales",
      icon: Briefcase,
      accent: "orange",
      decision: "Implement AI-powered lead scoring and automate outreach sequences. Freeze new SDR hiring.",
      budgetImpact: "-$85K",
      headcountImpact: "-3 FTE",
      confidence: 89,
      risk: "low" as const,
      trigger: "If Q2 pipeline drops below $2.5M, recommend 2 SDR hires",
    },
    {
      name: "Marketing",
      icon: Megaphone,
      accent: "red",
      decision: "Shift 60% budget to performance channels. Deploy AI content generation for 4x output.",
      budgetImpact: "+$120K",
      headcountImpact: "0 FTE",
      confidence: 82,
      risk: "medium" as const,
      trigger: "If CAC exceeds $180, revert to brand awareness mix",
    },
    {
      name: "Finance",
      icon: Wallet,
      accent: "green",
      decision: "Consolidate 3 vendor contracts. Implement dynamic pricing with 2.5% margin optimization.",
      budgetImpact: "-$195K",
      headcountImpact: "0 FTE",
      confidence: 94,
      risk: "low" as const,
      trigger: "If customer churn exceeds 8%, pause pricing changes",
    },
    {
      name: "Operations",
      icon: Settings2,
      accent: "blue",
      decision: "Automate 40% of manual workflows. Consolidate 2 regional offices into hybrid model.",
      budgetImpact: "-$220K",
      headcountImpact: "-5 FTE",
      confidence: 87,
      risk: "medium" as const,
      trigger: "If SLA breaches exceed 2%, restore on-site capacity",
    },
    {
      name: "Support",
      icon: Headphones,
      accent: "purple",
      decision: "Deploy AI chatbot for L1 queries (60% deflection). Upskill team for complex cases.",
      budgetImpact: "-$95K",
      headcountImpact: "-2 FTE",
      confidence: 91,
      risk: "low" as const,
      trigger: "If CSAT drops below 4.2, increase human agent ratio",
    },
    {
      name: "HR",
      icon: Users,
      accent: "teal",
      decision: "Freeze non-critical hiring. Implement performance-based variable compensation (+15%).",
      budgetImpact: "-$145K",
      headcountImpact: "-4 FTE",
      confidence: 85,
      risk: "medium" as const,
      trigger: "If voluntary attrition exceeds 12%, review freeze policy",
    },
  ];

  return (
    <div className="w-full px-6 py-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold">Functional Agent Decisions</h3>
          <p className="text-xs text-muted-foreground">
            Autonomous decisions with explainability and triggers
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
          <span>6 agents active</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {agents.map((agent, index) => (
          <AgentCard
            key={agent.name}
            {...agent}
            animationDelay={index * 100}
          />
        ))}
      </div>
    </div>
  );
};

export default AgentGrid;
