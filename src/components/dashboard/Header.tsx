import { Activity, Bell, Settings, User } from "lucide-react";

const Header = () => {
  return (
    <header className="w-full py-4 px-6 flex items-center justify-between border-b border-border/50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg glass-panel flex items-center justify-center glow-cyan">
          <Activity className="w-5 h-5 text-neon-cyan" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-gradient-cyan">
            AGENTIC ENTERPRISE
          </h1>
          <p className="text-xs text-muted-foreground tracking-widest uppercase">
            Executive Dashboard
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="w-9 h-9 rounded-lg glass-panel flex items-center justify-center hover:bg-muted/50 transition-colors">
          <Bell className="w-4 h-4 text-muted-foreground" />
        </button>
        <button className="w-9 h-9 rounded-lg glass-panel flex items-center justify-center hover:bg-muted/50 transition-colors">
          <Settings className="w-4 h-4 text-muted-foreground" />
        </button>
        <div className="ml-2 flex items-center gap-3 pl-4 border-l border-border/50">
          <div className="text-right">
            <p className="text-sm font-medium">Alexandra Chen</p>
            <p className="text-xs text-muted-foreground">Chief Executive Officer</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
            <User className="w-5 h-5 text-background" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
