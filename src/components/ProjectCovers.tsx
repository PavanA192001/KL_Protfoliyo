import React from 'react';
import { 
  Server, Shield, Users, Ticket, CheckCircle2, Circle, AlertCircle,
  Activity, Cpu, HardDrive, Database, ArrowRight, Monitor, Play,
  Wifi, Printer, ScanLine, Scale
} from 'lucide-react';
import { SiReact, SiFastapi, SiPostgresql, SiSqlite, SiRaspberrypi } from 'react-icons/si';

const CoverBadge: React.FC<{ label: string }> = ({ label }) => (
  <div className="absolute top-6 right-6 z-50 px-4 py-1.5 rounded-lg bg-background-primary/90 backdrop-blur-md border border-primary-blue/40 text-primary-blue text-xs font-bold tracking-widest uppercase shadow-2xl">
    {label}
  </div>
);

const ScaledContainer: React.FC<{ children: React.ReactNode, bg: string }> = ({ children, bg }) => (
  <div 
    className={`w-full h-full relative flex items-center justify-center overflow-hidden ${bg}`}
    style={{ containerType: 'size' }}
  >
    <div 
      className="w-[800px] h-[450px] absolute flex items-center justify-center"
      style={{ transform: 'scale(calc(min(100cqw / 800, 100cqh / 450)))' }}
    >
      {children}
    </div>
  </div>
);

export const Project1Cover: React.FC = () => {
  return (
    <ScaledContainer bg="bg-background-primary">
      <CoverBadge label="Concept UI" />
      
      {/* Dashboard Window */}
      <div className="w-[740px] h-[400px] bg-background-secondary rounded-2xl border border-border-primary/50 shadow-2xl flex flex-col overflow-hidden relative">
        {/* Top bar */}
        <div className="h-10 bg-background-primary/50 border-b border-border-primary/30 flex items-center px-4 gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-20 bg-background-primary/30 border-r border-border-primary/30 p-3 flex flex-col gap-4 items-center pt-6">
            <div className="w-12 h-12 rounded-xl bg-primary-blue/20 text-primary-blue flex items-center justify-center mb-4"><Ticket size={24} /></div>
            <div className="w-12 h-12 rounded-xl hover:bg-white/5 text-text-muted flex items-center justify-center transition-colors"><Users size={24} /></div>
            <div className="w-12 h-12 rounded-xl hover:bg-white/5 text-text-muted flex items-center justify-center transition-colors"><Shield size={24} /></div>
          </div>
          
          {/* Main Content */}
          <div className="flex-1 p-6 flex flex-col gap-5">
            <div className="flex justify-between items-center">
              <h4 className="text-xl font-bold text-text-primary">Service Desk</h4>
              <div className="flex gap-3">
                <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg text-xs font-medium text-text-secondary border border-white/5"><Shield size={14}/> Admin</div>
                <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg text-xs font-medium text-text-secondary border border-white/5"><Users size={14}/> Support</div>
              </div>
            </div>
            
            {/* Metric Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col transition-transform hover:-translate-y-1">
                <span className="text-xs text-text-muted uppercase font-semibold mb-1">Open Tickets</span>
                <span className="text-3xl font-bold text-cyan-400">24</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col transition-transform hover:-translate-y-1">
                <span className="text-xs text-text-muted uppercase font-semibold mb-1">Assigned</span>
                <span className="text-3xl font-bold text-primary-blue">18</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col transition-transform hover:-translate-y-1">
                <span className="text-xs text-text-muted uppercase font-semibold mb-1">Resolved</span>
                <span className="text-3xl font-bold text-green-400">142</span>
              </div>
            </div>

            {/* Table */}
            <div className="flex-1 bg-background-primary/30 rounded-xl border border-border-primary/20 p-4 flex flex-col gap-2.5">
              <div className="flex justify-between text-xs text-text-muted uppercase font-semibold px-2 pb-2 border-b border-white/5">
                <span className="w-24">ID</span>
                <span className="flex-1">Subject</span>
                <span className="w-24 text-right">Status</span>
              </div>
              {[ 
                { id: "SRV-102", sub: "Login timeout issue during peak hours", status: "Open", color: "text-cyan-400 bg-cyan-400/10", Icon: Circle },
                { id: "SRV-101", sub: "Database replication lag detected", status: "Assigned", color: "text-primary-blue bg-primary-blue/10", Icon: AlertCircle },
                { id: "SRV-100", sub: "Update user roles for engineering team", status: "Resolved", color: "text-green-400 bg-green-400/10", Icon: CheckCircle2 }
              ].map((row, i) => (
                <div key={i} className="flex justify-between items-center text-sm bg-white/5 px-3 py-2.5 rounded-lg border border-white/5">
                  <span className="w-24 text-text-secondary font-mono text-xs">{row.id}</span>
                  <span className="flex-1 text-text-primary truncate">{row.sub}</span>
                  <span className={`w-28 text-right flex items-center justify-end gap-1.5 px-2 py-1 rounded-md text-xs font-medium border border-current ${row.color}`}>
                    <row.Icon size={12} /> {row.status}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Tech Flow */}
            <div className="mt-auto flex justify-center items-center gap-4 text-xs font-bold text-text-muted bg-background-primary/50 py-3 rounded-xl border border-primary-blue/20">
              <span className="flex items-center gap-2 text-cyan-400"><SiReact size={18}/> React</span>
              <ArrowRight size={16} className="text-primary-blue/50" />
              <span className="flex items-center gap-2 text-green-400"><SiFastapi size={18}/> FastAPI</span>
              <ArrowRight size={16} className="text-primary-blue/50" />
              <span className="flex items-center gap-2 text-primary-blue"><SiPostgresql size={18}/> PostgreSQL</span>
            </div>
          </div>
        </div>
      </div>
    </ScaledContainer>
  );
};

export const Project2Cover: React.FC = () => {
  return (
    <ScaledContainer bg="bg-[#06101f]">
      <CoverBadge label="Dashboard Preview" />
      
      {/* Dashboard Grid */}
      <div className="w-[740px] h-[400px] grid grid-cols-3 grid-rows-3 gap-4">
        {/* Top Header/Health */}
        <div className="col-span-3 bg-background-secondary rounded-xl border border-primary-blue/20 p-4 flex justify-between items-center shadow-blue-glow">
          <div className="flex items-center gap-3">
            <Activity size={24} className="text-primary-blue" />
            <span className="text-sm font-bold text-text-primary uppercase tracking-wider">System Overview</span>
          </div>
          <div className="flex gap-3">
            <span className="bg-green-500/20 text-green-400 border border-green-500/30 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5">
              <CheckCircle2 size={14} /> Healthy
            </span>
            <span className="bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5">
              <AlertCircle size={14} /> Warning
            </span>
          </div>
        </div>

        {/* Circular Gauge CPU */}
        <div className="col-span-1 row-span-2 bg-background-secondary rounded-xl border border-border-primary/50 p-6 flex flex-col items-center justify-center relative group hover:border-cyan-400/30 transition-colors">
          <span className="text-xs font-semibold text-text-muted absolute top-4 left-4 uppercase tracking-wider">CPU Load</span>
          <div className="w-32 h-32 rounded-full border-[8px] border-background-primary relative flex items-center justify-center mt-4">
            <svg className="w-full h-full absolute -rotate-90">
              <circle cx="50%" cy="50%" r="45%" fill="none" stroke="rgba(34, 211, 238, 0.2)" strokeWidth="10%" />
              <circle cx="50%" cy="50%" r="45%" fill="none" stroke="#22d3ee" strokeWidth="10%" strokeDasharray="100" strokeDashoffset="35" className="group-hover:strokeDashoffset-20 transition-all duration-1000" />
            </svg>
            <div className="flex flex-col items-center relative z-10">
              <Cpu size={20} className="text-cyan-400 mb-1" />
              <span className="text-2xl font-bold text-text-primary">65%</span>
            </div>
          </div>
        </div>

        {/* RAM and Storage */}
        <div className="col-span-2 row-span-1 grid grid-cols-2 gap-4">
          <div className="bg-background-secondary rounded-xl border border-border-primary/50 p-5 flex flex-col justify-between hover:border-primary-blue/40 transition-colors">
            <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">Memory Usage</span>
            <div className="flex justify-between items-end">
              <span className="text-2xl font-bold text-primary-blue">12.4 GB</span>
              <Monitor size={20} className="text-primary-blue/50 mb-1" />
            </div>
            <div className="w-full h-2.5 bg-background-primary rounded-full mt-2 overflow-hidden shadow-inner">
              <div className="h-full bg-primary-blue w-[75%] rounded-full shadow-[0_0_10px_#2577ff]"></div>
            </div>
          </div>
          <div className="bg-background-secondary rounded-xl border border-border-primary/50 p-5 flex flex-col justify-between hover:border-purple-400/40 transition-colors">
            <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">Storage IOPS</span>
            <div className="flex justify-between items-end">
              <span className="text-2xl font-bold text-purple-400">842 /s</span>
              <HardDrive size={20} className="text-purple-400/50 mb-1" />
            </div>
            <div className="w-full h-2.5 bg-background-primary rounded-full mt-2 overflow-hidden shadow-inner">
              <div className="h-full bg-purple-400 w-[45%] rounded-full shadow-[0_0_10px_#a855f7]"></div>
            </div>
          </div>
        </div>

        {/* Line Chart */}
        <div className="col-span-2 row-span-1 bg-background-secondary rounded-xl border border-border-primary/50 p-5 relative overflow-hidden flex flex-col justify-end group hover:border-primary-blue/30 transition-colors">
          <span className="text-xs font-semibold text-text-muted absolute top-4 left-4 uppercase tracking-wider z-10">Network Traffic</span>
          {/* Mock Chart lines */}
          <div className="w-full h-[65%] flex items-end gap-1.5 px-2">
            {[40, 60, 45, 80, 55, 70, 90, 65, 85, 50, 75, 85, 60, 95].map((h, i) => (
              <div key={i} className="flex-1 bg-primary-blue/20 rounded-t-sm transition-all duration-500 group-hover:bg-primary-blue/40 relative" style={{ height: `${h}%`, transitionDelay: `${i * 20}ms` }}>
                <div className="w-full bg-primary-blue rounded-t-sm shadow-[0_0_8px_#2577ff] absolute top-0" style={{ height: '3px' }}></div>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture Flow */}
        <div className="col-span-3 bg-background-secondary rounded-xl border border-primary-blue/30 p-4 flex justify-between items-center px-8 shadow-inner">
          <div className="flex flex-col items-center gap-2 w-1/4">
            <div className="w-12 h-12 rounded-xl bg-blue-900/40 border border-cyan-400/20 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.1)]"><SiSqlite size={24}/></div>
            <span className="text-xs font-semibold text-text-secondary">SQLite Edge</span>
          </div>
          
          <div className="flex-1 relative flex items-center justify-center">
            <div className="absolute w-full h-[2px] bg-primary-blue/30 border-dashed border-t-2 border-primary-blue/50"></div>
            <div className="w-3 h-3 rounded-full bg-primary-blue absolute left-1/4 animate-ping shadow-[0_0_10px_#2577ff]"></div>
            
            <div className="z-10 bg-background-secondary border-2 border-primary-blue px-4 py-2 rounded-lg text-xs text-primary-blue font-bold flex items-center gap-2 shadow-blue-glow transform hover:scale-105 transition-transform">
              <Play size={12} className="text-cyan-400" /> ETL Worker
            </div>
            
            <div className="w-3 h-3 rounded-full bg-primary-blue absolute right-1/4 animate-ping shadow-[0_0_10px_#2577ff]" style={{ animationDelay: '0.5s' }}></div>
          </div>

          <div className="flex flex-col items-center gap-2 w-1/4">
            <div className="w-12 h-12 rounded-xl bg-blue-900/40 border border-primary-blue/20 flex items-center justify-center text-primary-blue shadow-[0_0_15px_rgba(37,119,255,0.1)]"><Database size={24}/></div>
            <span className="text-xs font-semibold text-text-secondary">PostgreSQL</span>
          </div>
        </div>
      </div>
    </ScaledContainer>
  );
};

export const Project3Cover: React.FC = () => {
  return (
    <ScaledContainer bg="bg-[#030914]">
      <CoverBadge label="Architecture Preview" />
      
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,119,255,0.05)_2px,transparent_2px),linear-gradient(90deg,rgba(37,119,255,0.05)_2px,transparent_2px)] bg-[size:40px_40px]"></div>

      {/* Main Container */}
      <div className="w-[740px] h-[400px] relative z-10 flex flex-col justify-between items-center py-4">
        
        {/* Top edge devices */}
        <div className="flex justify-between w-full px-12">
          {[
            { icon: ScanLine, label: "Barcode" },
            { icon: Wifi, label: "RFID Reader" },
            { icon: Printer, label: "Printer" },
            { icon: Scale, label: "Weighing" }
          ].map((device, i) => (
            <div key={i} className="flex flex-col items-center gap-2 bg-background-secondary/80 backdrop-blur-md border border-border-primary/80 p-3 rounded-xl w-24 text-center transition-transform hover:-translate-y-2 hover:border-cyan-400/50 shadow-lg">
              <device.icon size={24} className="text-cyan-400" />
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">{device.label}</span>
            </div>
          ))}
        </div>

        {/* Central Hub */}
        <div className="relative flex justify-center items-center w-full flex-1 my-4">
          {/* Connection Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full -z-10 overflow-visible" style={{ pointerEvents: 'none' }}>
            {/* Top lines to Hub */}
            <path d="M 15% 10% L 46% 45%" stroke="rgba(34, 211, 238, 0.4)" strokeWidth="2" fill="none" strokeDasharray="6 6" className="animate-[dash_20s_linear_infinite]" />
            <path d="M 38% 10% L 48% 45%" stroke="rgba(34, 211, 238, 0.4)" strokeWidth="2" fill="none" strokeDasharray="6 6" className="animate-[dash_20s_linear_infinite]" />
            <path d="M 62% 10% L 52% 45%" stroke="rgba(34, 211, 238, 0.4)" strokeWidth="2" fill="none" strokeDasharray="6 6" className="animate-[dash_20s_linear_infinite]" />
            <path d="M 85% 10% L 54% 45%" stroke="rgba(34, 211, 238, 0.4)" strokeWidth="2" fill="none" strokeDasharray="6 6" className="animate-[dash_20s_linear_infinite]" />
            {/* Bottom lines from Hub */}
            <path d="M 48% 55% L 35% 85%" stroke="rgba(37, 119, 255, 0.5)" strokeWidth="3" fill="none" />
            <path d="M 52% 55% L 65% 85%" stroke="rgba(37, 119, 255, 0.5)" strokeWidth="3" fill="none" />
          </svg>
          
          <div className="bg-background-primary border-4 border-primary-blue px-6 py-4 rounded-2xl shadow-[0_0_30px_rgba(37,119,255,0.4)] flex flex-col items-center gap-2 relative z-10">
            <div className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 rounded-full border-4 border-background-primary animate-pulse shadow-[0_0_15px_#22c55e]"></div>
            <SiRaspberrypi size={40} className="text-[#C51A4A]" />
            <span className="text-xs font-bold text-text-primary text-center leading-tight uppercase tracking-widest mt-1">Industrial<br/>Gateway</span>
            <span className="text-[9px] font-bold text-green-400 border border-green-500/30 bg-green-500/10 px-2 py-0.5 rounded mt-1 uppercase tracking-wider">Connected</span>
          </div>
        </div>

        {/* Bottom layer */}
        <div className="flex justify-center gap-16 w-[80%] pb-4">
          <div className="flex flex-col items-center gap-2 bg-background-secondary/90 backdrop-blur-md border border-primary-blue/30 p-4 rounded-xl w-36 text-center shadow-[0_0_20px_rgba(37,119,255,0.15)] transition-all hover:border-primary-blue/70 hover:-translate-y-1">
            <Server size={28} className="text-primary-blue" />
            <span className="text-xs font-bold text-primary-blue uppercase tracking-wider mt-1">FastAPI Server</span>
            <span className="text-[9px] font-bold text-green-400 border border-green-500/30 bg-green-500/10 px-2 py-0.5 rounded mt-1 uppercase tracking-wider">Validated</span>
          </div>
          
          <div className="flex flex-col items-center gap-2 bg-background-secondary/90 backdrop-blur-md border border-primary-blue/30 p-4 rounded-xl w-36 text-center shadow-[0_0_20px_rgba(37,119,255,0.15)] transition-all hover:border-primary-blue/70 hover:-translate-y-1">
            <Database size={28} className="text-primary-blue" />
            <span className="text-xs font-bold text-primary-blue uppercase tracking-wider mt-1">PostgreSQL</span>
            <span className="text-[9px] font-bold text-cyan-400 border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 rounded mt-1 uppercase tracking-wider">Synced</span>
          </div>
        </div>
        
        {/* Label */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-16 bg-background-primary/95 border-2 border-border-primary/80 px-6 py-2 rounded-full whitespace-nowrap shadow-2xl z-20">
          <span className="text-[11px] text-text-primary font-bold tracking-[0.2em] uppercase">Industrial Access & Workflow Automation</span>
        </div>

      </div>
    </ScaledContainer>
  );
};
