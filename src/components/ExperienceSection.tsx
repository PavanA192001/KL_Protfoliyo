import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin, Code2, Shield, Briefcase } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-20 max-w-[1500px] mx-auto px-4 md:px-6 lg:px-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-2 h-2 rounded-full bg-primary-blue shadow-blue-glow"></div>
        <h2 className="text-2xl font-bold">Professional Experience</h2>
      </div>

      <div className="portfolio-card p-6 md:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Company Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3 text-primary-blue mb-2">
                <Building2 size={24} />
                <h3 className="text-xl font-bold text-text-primary">{experience.company}</h3>
              </div>
              <p className="text-primary-blue font-medium">{experience.role}</p>
            </div>
            
            <div className="flex flex-col gap-3 text-text-secondary text-sm">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{experience.period}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>{experience.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Middle Timeline */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 relative border-l border-primary-blue/30 pl-8 ml-4 lg:ml-0"
          >
            <div className="flex flex-col gap-8">
              {experience.achievements.map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[39px] top-1.5 w-3 h-3 rounded-full bg-primary-blue shadow-blue-glow"></div>
                  <p className="text-text-secondary leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Highlight */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="h-full rounded-xl p-6 relative overflow-hidden group bg-gradient-to-br from-background-secondary/80 to-background-primary border border-primary-blue/20 hover:border-primary-blue/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,119,255,0.15)] flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-blue/10 blur-[50px] rounded-full pointer-events-none transition-transform group-hover:scale-110"></div>
              
              <h4 className="text-primary-blue font-bold text-xs tracking-widest uppercase mb-6 text-center">Experience Impact</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 w-full mb-6">
                
                {/* Metric 1 */}
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3 lg:gap-4 text-center lg:text-left">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue/20 transition-colors">
                    <Code2 size={18} />
                  </div>
                  <div>
                    <div className="text-xl lg:text-2xl font-bold text-text-primary">12+</div>
                    <div className="text-xs text-text-secondary mt-0.5">REST APIs Delivered</div>
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3 lg:gap-4 text-center lg:text-left">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue/20 transition-colors">
                    <Shield size={18} />
                  </div>
                  <div>
                    <div className="text-xl lg:text-2xl font-bold text-text-primary">3</div>
                    <div className="text-xs text-text-secondary mt-0.5">User Roles Secured</div>
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3 lg:gap-4 text-center lg:text-left">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue/20 transition-colors">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <div className="text-xl lg:text-2xl font-bold text-text-primary">3</div>
                    <div className="text-xs text-text-secondary mt-0.5">Enterprise Projects</div>
                  </div>
                </div>

              </div>
              
              <div className="mt-auto pt-5 border-t border-border-primary/50 text-center">
                <p className="text-[11px] text-text-muted leading-relaxed">
                  Focused on secure APIs, scalable backend systems and reliable enterprise applications.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
