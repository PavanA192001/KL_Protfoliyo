import React from 'react';
import { Server, Database, Cloud, Code2, ArrowDown } from 'lucide-react';

export const ArchitectureSection: React.FC = () => {
  return (
    <div className="portfolio-card p-6 md:p-8 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-8">
        <h3 className="text-xl font-bold">Architecture Snapshot</h3>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center py-4">
        <div className="flex flex-col items-center gap-3 w-full max-w-sm">
          {/* React Frontend */}
          <div className="w-full bg-background-secondary border border-border-primary rounded-xl p-4 flex items-center justify-center gap-3 hover:border-primary-blue transition-colors">
            <Code2 className="text-[#61DAFB]" size={24} />
            <span className="font-medium">React Frontend</span>
          </div>

          <ArrowDown className="text-primary-blue/50" size={24} />

          {/* REST API */}
          <div className="w-full bg-background-secondary border border-border-primary rounded-xl p-4 flex items-center justify-center gap-3 hover:border-primary-blue transition-colors">
            <Server className="text-text-primary" size={24} />
            <span className="font-medium text-center">REST API<br/><span className="text-xs text-text-secondary">(JWT Auth)</span></span>
          </div>

          <ArrowDown className="text-primary-blue/50" size={24} />

          {/* Backend */}
          <div className="w-full bg-background-secondary border border-border-primary rounded-xl p-4 flex items-center justify-center gap-3 hover:border-primary-blue transition-colors">
            <Server className="text-[#009688]" size={24} />
            <span className="font-medium text-center">FastAPI / ASP.NET Core<br/><span className="text-xs text-text-secondary">Backend</span></span>
          </div>

          <ArrowDown className="text-primary-blue/50" size={24} />

          {/* Database & Deployment */}
          <div className="w-full grid grid-cols-2 gap-4">
            <div className="bg-background-secondary border border-border-primary rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-primary-blue transition-colors text-center">
              <Database className="text-[#336791]" size={24} />
              <span className="font-medium text-sm">PostgreSQL<br/><span className="text-xs text-text-secondary">Database</span></span>
            </div>
            <div className="bg-background-secondary border border-border-primary rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-primary-blue transition-colors text-center">
              <Cloud className="text-[#2496ED]" size={24} />
              <span className="font-medium text-sm">Docker<br/><span className="text-xs text-text-secondary">Deployment</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
