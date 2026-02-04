import { useState, useMemo } from "react";
import Header from "@/components/dashboard/Header";
import CommandBar from "@/components/dashboard/CommandBar";
import KPIStrip from "@/components/dashboard/KPIStrip";
import ConflictResolution from "@/components/dashboard/ConflictResolution";
import AgentGrid from "@/components/dashboard/AgentGrid";
import GovernancePanel from "@/components/dashboard/GovernancePanel";
import OutcomeCharts from "@/components/dashboard/OutcomeCharts";
import { calculateMetrics } from "@/lib/calculations";

const Index = () => {
  const [investment, setInvestment] = useState(620000);
  const [timeline, setTimeline] = useState(12);

  // Calculate all metrics based on investment and timeline
  const metrics = useMemo(() => {
    return calculateMetrics(investment, timeline);
  }, [investment, timeline]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pb-8">
        <CommandBar
          investment={investment}
          timeline={timeline}
          onInvestmentChange={setInvestment}
          onTimelineChange={setTimeline}
        />
        
        <KPIStrip 
          investment={investment}
          profitGrowth={metrics.profitGrowth}
          ctcReduction={metrics.ctcReduction}
          overallConfidence={metrics.overallConfidence}
        />
        
        <ConflictResolution conflicts={metrics.conflicts} />
        
        <div className="px-6 py-4">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-9">
              <AgentGrid agents={metrics.agents} />
            </div>
            <div className="col-span-3">
              <GovernancePanel 
                confidence={metrics.overallConfidence}
                totalSavings={metrics.totalSavings}
                investment={investment}
              />
            </div>
          </div>
        </div>
        
        <OutcomeCharts 
          profitData={metrics.profitProjection}
          ctcData={metrics.ctcProjection}
          profitTarget={metrics.profitGrowth}
          ctcTarget={metrics.ctcReduction}
          totalSavings={metrics.totalSavings}
        />
      </main>
    </div>
  );
};

export default Index;
