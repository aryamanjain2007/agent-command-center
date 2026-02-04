import { useState } from "react";
import Header from "@/components/dashboard/Header";
import CommandBar from "@/components/dashboard/CommandBar";
import KPIStrip from "@/components/dashboard/KPIStrip";
import ConflictResolution from "@/components/dashboard/ConflictResolution";
import AgentGrid from "@/components/dashboard/AgentGrid";
import GovernancePanel from "@/components/dashboard/GovernancePanel";
import OutcomeCharts from "@/components/dashboard/OutcomeCharts";

const Index = () => {
  const [investment, setInvestment] = useState(620000);
  const [timeline, setTimeline] = useState(12);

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
        
        <KPIStrip investment={investment} />
        
        <ConflictResolution />
        
        <div className="px-6 py-4">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-9">
              <AgentGrid />
            </div>
            <div className="col-span-3">
              <GovernancePanel />
            </div>
          </div>
        </div>
        
        <OutcomeCharts />
      </main>
    </div>
  );
};

export default Index;
