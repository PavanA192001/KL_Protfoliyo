import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Zap, ArrowDown, Layout, Code2, Database, ShieldCheck, CheckCircle2, Waypoints } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export const ProfessionalHighlights: React.FC = () => {
  return (
    <section className="py-20 max-w-[1500px] mx-auto px-4 md:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* CARD 1 — ENGINEERING CAPABILITIES */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-background-secondary border border-border-primary/50 rounded-2xl p-6 md:p-8 flex flex-col h-full group hover:border-primary-blue/30 hover:shadow-[0_0_30px_rgba(37,119,255,0.05)] transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-background-card/90 border border-primary-blue/20 flex items-center justify-center text-primary-blue shadow-blue-glow">
              <Wrench size={20} />
            </div>
            <h3 className="text-xl font-bold text-text-primary leading-tight">Engineering Capabilities</h3>
          </div>

          <div className="flex flex-col gap-5 flex-grow">
            <div>
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-muted mb-3">
                <Layout size={14} className="text-cyan-400" /> Frontend
              </h4>
              <div className="flex flex-wrap gap-2">
                {["React", "TypeScript", "Responsive UI"].map(skill => (
                  <span key={skill} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-text-primary text-xs font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-muted mb-3">
                <Code2 size={14} className="text-green-400" /> Backend
              </h4>
              <div className="flex flex-wrap gap-2">
                {["FastAPI", "ASP.NET Core", "REST APIs", "JWT Authentication"].map(skill => (
                  <span key={skill} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-text-primary text-xs font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-muted mb-3">
                <Database size={14} className="text-purple-400" /> Data
              </h4>
              <div className="flex flex-wrap gap-2">
                {["PostgreSQL", "SQLite", "MongoDB", "ETL Processing"].map(skill => (
                  <span key={skill} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-text-primary text-xs font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-muted mb-3">
                <ShieldCheck size={14} className="text-blue-400" /> Engineering
              </h4>
              <div className="flex flex-wrap gap-2">
                {["RBAC", "Background Workers", "API Integration", "Debugging"].map(skill => (
                  <span key={skill} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-text-primary text-xs font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* CARD 2 — APPLICATION WORKFLOW */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-background-secondary border border-border-primary/50 rounded-2xl p-6 md:p-8 flex flex-col h-full group hover:border-primary-blue/30 hover:shadow-[0_0_30px_rgba(37,119,255,0.05)] transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-background-card/90 border border-primary-blue/20 flex items-center justify-center text-primary-blue shadow-blue-glow">
              <Waypoints size={20} />
            </div>
            <h3 className="text-xl font-bold text-text-primary leading-tight">Application Workflow</h3>
          </div>
          
          <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-6">Typical Full-Stack Workflow</p>

          <div className="flex flex-col items-center flex-grow py-4 w-full px-2">
            {[
              { name: "React Frontend", color: "text-cyan-400", border: "border-cyan-500/30", bg: "bg-cyan-500/10" },
              { name: "REST API Integration", color: "text-purple-400", border: "border-purple-500/30", bg: "bg-purple-500/10" },
              { name: "FastAPI / ASP.NET Core", color: "text-green-400", border: "border-green-500/30", bg: "bg-green-500/10" },
              { name: "JWT Authentication & RBAC", color: "text-orange-400", border: "border-orange-500/30", bg: "bg-orange-500/10" },
              { name: "PostgreSQL / SQLite / MongoDB", color: "text-blue-400", border: "border-blue-500/30", bg: "bg-blue-500/10" },
            ].map((step, idx, arr) => (
              <React.Fragment key={idx}>
                <div className={`w-full text-center py-3 px-4 rounded-xl border ${step.border} ${step.bg} shadow-sm flex items-center justify-center`}>
                  <span className={`text-sm font-bold tracking-wide ${step.color}`}>{step.name}</span>
                </div>
                {idx < arr.length - 1 && (
                  <div className="flex justify-center py-2">
                    <ArrowDown size={20} className="text-text-muted/50" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-border-primary/50 text-center">
            <p className="text-sm font-medium text-text-secondary leading-relaxed">
              Experienced in connecting responsive frontend applications with secure backend APIs and relational databases.
            </p>
          </div>
        </motion.div>

        {/* CARD 3 — PROFESSIONAL STRENGTHS */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-background-secondary border border-border-primary/50 rounded-2xl p-6 md:p-8 flex flex-col h-full group hover:border-primary-blue/30 hover:shadow-[0_0_30px_rgba(37,119,255,0.05)] transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-background-card/90 border border-primary-blue/20 flex items-center justify-center text-primary-blue shadow-blue-glow">
              <Zap size={20} />
            </div>
            <h3 className="text-xl font-bold text-text-primary leading-tight">Professional Strengths</h3>
          </div>

          <p className="text-sm font-medium text-text-secondary leading-relaxed mb-6">
            Focused on building reliable software solutions that translate business requirements into secure and maintainable applications.
          </p>

          <div className="flex flex-col gap-3 flex-grow">
            {[
              "Full-stack application development",
              "Secure authentication and authorization",
              "API and database integration",
              "Business requirement implementation",
              "Cross-functional collaboration",
              "Debugging and issue resolution",
              "Maintainable and reusable code",
              "Enterprise application development"
            ].map((strength, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 size={16} className="text-primary-blue shrink-0 mt-0.5" />
                <span className="text-sm text-text-primary font-medium">{strength}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-border-primary/50">
            <a 
              href="https://github.com/Anusha24-cre" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors text-sm font-bold text-text-primary hover:text-primary-blue"
            >
              <FaGithub size={18} /> View GitHub Profile
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
