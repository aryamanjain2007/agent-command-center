// Core calculation engine for the Agentic Enterprise Dashboard

export interface AgentData {
  name: string;
  baseAllocation: number; // percentage of total investment
  baseSavings: number; // base savings amount
  baseHeadcount: number; // base headcount change
  baseConfidence: number; // base confidence %
  riskFactor: number; // 0-1, affects confidence
}

export interface CalculatedAgent {
  name: string;
  budgetImpact: number;
  headcountImpact: number;
  confidence: number;
  risk: "low" | "medium" | "high";
  decision: string;
  trigger: string;
}

export interface CalculatedMetrics {
  profitGrowth: number;
  ctcReduction: number;
  overallConfidence: number;
  totalSavings: number;
  totalHeadcountChange: number;
  agents: CalculatedAgent[];
  profitProjection: { week: string; actual: number | null; projected: number }[];
  ctcProjection: { week: string; actual: number | null; projected: number }[];
  conflicts: ConflictData[];
}

export interface ConflictData {
  id: number;
  conflict: string;
  versus: string;
  resolution: string;
  status: "resolved" | "in-progress";
  agents: string[];
  savingsImpact: number;
}

const BASE_AGENTS: AgentData[] = [
  { name: "Sales", baseAllocation: 0.14, baseSavings: 85000, baseHeadcount: -3, baseConfidence: 89, riskFactor: 0.2 },
  { name: "Marketing", baseAllocation: 0.19, baseSavings: -120000, baseHeadcount: 0, baseConfidence: 82, riskFactor: 0.4 },
  { name: "Finance", baseAllocation: 0.15, baseSavings: 195000, baseHeadcount: 0, baseConfidence: 94, riskFactor: 0.1 },
  { name: "Operations", baseAllocation: 0.22, baseSavings: 220000, baseHeadcount: -5, baseConfidence: 87, riskFactor: 0.35 },
  { name: "Support", baseAllocation: 0.15, baseSavings: 95000, baseHeadcount: -2, baseConfidence: 91, riskFactor: 0.15 },
  { name: "HR", baseAllocation: 0.15, baseSavings: 145000, baseHeadcount: -4, baseConfidence: 85, riskFactor: 0.3 },
];

const AGENT_DECISIONS: Record<string, { decision: string; trigger: string }> = {
  Sales: {
    decision: "Implement AI-powered lead scoring and automate outreach sequences. Freeze new SDR hiring.",
    trigger: "If Q2 pipeline drops below $2.5M, recommend 2 SDR hires",
  },
  Marketing: {
    decision: "Shift 60% budget to performance channels. Deploy AI content generation for 4x output.",
    trigger: "If CAC exceeds $180, revert to brand awareness mix",
  },
  Finance: {
    decision: "Consolidate 3 vendor contracts. Implement dynamic pricing with 2.5% margin optimization.",
    trigger: "If customer churn exceeds 8%, pause pricing changes",
  },
  Operations: {
    decision: "Automate 40% of manual workflows. Consolidate 2 regional offices into hybrid model.",
    trigger: "If SLA breaches exceed 2%, restore on-site capacity",
  },
  Support: {
    decision: "Deploy AI chatbot for L1 queries (60% deflection). Upskill team for complex cases.",
    trigger: "If CSAT drops below 4.2, increase human agent ratio",
  },
  HR: {
    decision: "Freeze non-critical hiring. Implement performance-based variable compensation (+15%).",
    trigger: "If voluntary attrition exceeds 12%, review freeze policy",
  },
};

// Calculate investment adequacy factor (how well-funded the initiative is)
function getInvestmentAdequacy(investment: number): number {
  const optimalInvestment = 800000;
  const minInvestment = 200000;
  
  if (investment >= optimalInvestment) return 1.0;
  if (investment <= minInvestment) return 0.5;
  
  return 0.5 + 0.5 * ((investment - minInvestment) / (optimalInvestment - minInvestment));
}

// Calculate timeline factor (how timeline affects execution)
function getTimelineFactor(timeline: number): number {
  const optimalTimeline = 16;
  const minTimeline = 6;
  
  if (timeline >= optimalTimeline) return 1.0;
  if (timeline <= minTimeline) return 0.6;
  
  return 0.6 + 0.4 * ((timeline - minTimeline) / (optimalTimeline - minTimeline));
}

// Calculate risk level based on confidence
function getRiskLevel(confidence: number): "low" | "medium" | "high" {
  if (confidence >= 85) return "low";
  if (confidence >= 70) return "medium";
  return "high";
}

// Scale headcount based on timeline (shorter timeline = less layoffs possible)
function scaleHeadcount(baseHeadcount: number, timeline: number): number {
  const factor = Math.min(1, timeline / 12);
  return Math.round(baseHeadcount * factor);
}

// Scale budget impact based on investment
function scaleBudget(baseSavings: number, investment: number, allocation: number): number {
  const baseInvestment = 620000;
  const ratio = investment / baseInvestment;
  
  if (baseSavings < 0) {
    // This is a cost (marketing spend)
    return Math.round(baseSavings * ratio);
  }
  
  // Savings scale with investment but with diminishing returns
  return Math.round(baseSavings * Math.pow(ratio, 0.8));
}

export function calculateMetrics(investment: number, timeline: number): CalculatedMetrics {
  const investmentAdequacy = getInvestmentAdequacy(investment);
  const timelineFactor = getTimelineFactor(timeline);
  
  // Calculate agent data
  const agents: CalculatedAgent[] = BASE_AGENTS.map((agent) => {
    const budgetImpact = scaleBudget(agent.baseSavings, investment, agent.baseAllocation);
    const headcountImpact = scaleHeadcount(agent.baseHeadcount, timeline);
    
    // Confidence affected by investment adequacy and timeline
    const adjustedConfidence = Math.round(
      agent.baseConfidence * 
      (0.7 + 0.3 * investmentAdequacy) * 
      (0.8 + 0.2 * timelineFactor) *
      (1 - agent.riskFactor * 0.1)
    );
    
    return {
      name: agent.name,
      budgetImpact,
      headcountImpact,
      confidence: Math.min(99, Math.max(50, adjustedConfidence)),
      risk: getRiskLevel(adjustedConfidence),
      decision: AGENT_DECISIONS[agent.name].decision,
      trigger: AGENT_DECISIONS[agent.name].trigger,
    };
  });
  
  // Calculate totals
  const totalSavings = agents.reduce((sum, a) => sum + a.budgetImpact, 0);
  const totalHeadcountChange = agents.reduce((sum, a) => sum + a.headcountImpact, 0);
  
  // Overall confidence is weighted average
  const overallConfidence = Math.round(
    agents.reduce((sum, a) => sum + a.confidence, 0) / agents.length
  );
  
  // Calculate profit growth based on investment and timeline
  const baseProfit = 15; // target 15%
  const achievableProfit = baseProfit * investmentAdequacy * timelineFactor;
  
  // Calculate CTC reduction based on headcount changes and timeline
  const baseCTC = 2; // target 2%
  const achievableCTC = baseCTC * (totalHeadcountChange < 0 ? Math.min(1.2, Math.abs(totalHeadcountChange) / 10) : 0.5);
  
  // Generate profit projection data
  const profitProjection = generateProfitProjection(achievableProfit, timeline);
  
  // Generate CTC projection data
  const ctcProjection = generateCTCProjection(achievableCTC, timeline);
  
  // Calculate conflict data
  const conflicts = generateConflicts(investment, timeline, totalHeadcountChange);
  
  return {
    profitGrowth: Math.round(achievableProfit * 10) / 10,
    ctcReduction: Math.round(achievableCTC * 10) / 10,
    overallConfidence,
    totalSavings,
    totalHeadcountChange,
    agents,
    profitProjection,
    ctcProjection,
    conflicts,
  };
}

function generateProfitProjection(targetProfit: number, timeline: number): { week: string; actual: number | null; projected: number }[] {
  const data = [];
  const currentWeek = 6; // Simulate we're in week 6
  
  for (let i = 1; i <= timeline; i++) {
    const progress = i / timeline;
    const projected = targetProfit * Math.pow(progress, 0.7); // S-curve growth
    
    // Add some variance to actuals
    const variance = (Math.random() - 0.5) * 0.8;
    const actual = i <= currentWeek ? projected + variance : null;
    
    data.push({
      week: `W${i}`,
      actual: actual !== null ? Math.round(actual * 10) / 10 : null,
      projected: Math.round(projected * 10) / 10,
    });
  }
  
  return data;
}

function generateCTCProjection(targetReduction: number, timeline: number): { week: string; actual: number | null; projected: number }[] {
  const data = [];
  const currentWeek = 6;
  const startValue = 100;
  
  for (let i = 1; i <= timeline; i++) {
    const progress = i / timeline;
    const projected = startValue - (targetReduction * progress);
    
    // Add some variance to actuals
    const variance = (Math.random() - 0.5) * 0.3;
    const actual = i <= currentWeek ? projected + variance : null;
    
    data.push({
      week: `W${i}`,
      actual: actual !== null ? Math.round(actual * 100) / 100 : null,
      projected: Math.round(projected * 100) / 100,
    });
  }
  
  return data;
}

function generateConflicts(investment: number, timeline: number, headcountChange: number): ConflictData[] {
  const investmentK = investment / 1000;
  
  return [
    {
      id: 1,
      conflict: "Sales Hiring Freeze",
      versus: "CTC Reduction Target",
      resolution: `Automate sales workflows + variable compensation (saves $${Math.round(investmentK * 0.12)}K)`,
      status: "resolved",
      agents: ["Sales", "HR", "Finance"],
      savingsImpact: investment * 0.12,
    },
    {
      id: 2,
      conflict: "Marketing Budget Increase",
      versus: "Overall Cost Control",
      resolution: `Performance marketing with ${Math.round(30 + timeline)}% lower CAC via AI targeting`,
      status: "resolved",
      agents: ["Marketing", "Finance"],
      savingsImpact: investment * 0.08,
    },
    {
      id: 3,
      conflict: "Support Team Expansion",
      versus: "Headcount Freeze",
      resolution: `AI chatbot handles ${Math.min(75, 50 + Math.abs(headcountChange) * 3)}% of L1 queries, upskill existing team`,
      status: timeline >= 10 ? "resolved" : "in-progress",
      agents: ["Support", "Operations", "HR"],
      savingsImpact: investment * 0.1,
    },
  ];
}

// Format currency for display
export function formatCurrency(value: number, showSign = false): string {
  const absValue = Math.abs(value);
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    notation: absValue >= 1000000 ? 'compact' : 'standard',
  }).format(absValue);
  
  if (showSign) {
    return value >= 0 ? `+${formatted}` : `-${formatted}`;
  }
  
  return value >= 0 ? formatted : `-${formatted}`;
}

// Format budget impact for agent cards
export function formatBudgetImpact(value: number): string {
  const absValue = Math.abs(value);
  if (absValue >= 1000000) {
    return `${value >= 0 ? '+' : '-'}$${(absValue / 1000000).toFixed(1)}M`;
  }
  return `${value >= 0 ? '+' : '-'}$${Math.round(absValue / 1000)}K`;
}
