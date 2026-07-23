import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Target, CheckCircle2, ChevronDown, ChevronUp, Code2, Waypoints } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [expandedProjects, setExpandedProjects] = useState<number[]>([]);

  const toggleExpand = (id: number) => {
    setExpandedProjects(prev => 
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  return (
    <section id="projects" className="py-20 max-w-[1500px] mx-auto px-4 md:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary-blue shadow-blue-glow"></div>
          <h2 className="text-2xl font-bold">Featured Projects</h2>
        </div>
        <a href="#projects" className="text-primary-blue hover:text-secondary-blue font-medium flex items-center gap-2 group">
          View All Projects <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {portfolioData.projects.map((project, idx) => {
          const isExpanded = expandedProjects.includes(project.id);
          const displayedFeatures = isExpanded ? project.keyFeatures : project.keyFeatures.slice(0, 4);

          return (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-background-secondary border border-border-primary/50 rounded-2xl p-6 md:p-8 flex flex-col h-full group hover:border-primary-blue/30 hover:shadow-[0_0_30px_rgba(37,119,255,0.05)] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Badge & Title */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-background-card/90 border border-primary-blue/20 flex items-center justify-center font-bold text-primary-blue shadow-blue-glow">
                  {project.id}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-primary group-hover:text-primary-blue transition-colors leading-tight">{project.title}</h3>
                </div>
              </div>

              {/* Summary */}
              <p className="text-text-secondary text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Objective */}
              <div className="mb-6">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-muted mb-2">
                  <Target size={14} className="text-cyan-400" /> Objective
                </h4>
                <p className="text-sm font-medium text-text-primary leading-relaxed bg-white/5 border border-white/5 p-3 rounded-lg">
                  {project.objective}
                </p>
              </div>

              {/* Key Features */}
              <div className="mb-6">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-muted mb-3">
                  <CheckCircle2 size={14} className="text-green-400" /> Key Features
                </h4>
                <div className="flex flex-col gap-2">
                  {displayedFeatures.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-green-500/70 mt-0.5 shrink-0" />
                      <span className="text-sm text-text-secondary leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>
                {project.keyFeatures.length > 4 && (
                  <button 
                    onClick={() => toggleExpand(project.id)}
                    className="mt-3 flex items-center gap-1 text-xs font-bold text-primary-blue hover:text-cyan-400 transition-colors"
                  >
                    {isExpanded ? (
                      <><ChevronUp size={14} /> Show Less</>
                    ) : (
                      <><ChevronDown size={14} /> View Details ({project.keyFeatures.length - 4} more)</>
                    )}
                  </button>
                )}
              </div>

              {/* Expandable Content (Contributions & Architecture) */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="w-full h-px bg-border-primary/50 my-6"></div>
                    
                    {/* Contributions */}
                    <div className="mb-6">
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-muted mb-3">
                        <Code2 size={14} className="text-purple-400" /> My Contribution
                      </h4>
                      <ul className="list-disc list-inside text-sm text-text-secondary flex flex-col gap-1.5 marker:text-purple-500/50">
                        {project.contributions.map((contrib, i) => (
                          <li key={i}>{contrib}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Architecture Flow */}
                    <div className="mb-6">
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-muted mb-3">
                        <Waypoints size={14} className="text-blue-400" /> Architecture Flow
                      </h4>
                      <div className="bg-background-primary/50 border border-primary-blue/20 p-4 rounded-xl flex flex-wrap items-center gap-2 text-xs font-medium text-text-primary">
                        {project.architecture.map((step, i) => (
                          <React.Fragment key={i}>
                            <span className="bg-primary-blue/10 border border-primary-blue/30 px-2 py-1 rounded-md text-primary-blue text-center whitespace-nowrap">
                              {step}
                            </span>
                            {i < project.architecture.length - 1 && (
                              <ArrowRight size={14} className="text-text-muted/50" />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Push remaining content to bottom */}
              <div className="mt-auto">
                <div className="w-full h-px bg-border-primary/50 mb-6"></div>
                
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-text-primary text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
