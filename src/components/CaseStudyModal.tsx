import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Rocket, CheckCircle2, AlertCircle, Lightbulb, Code2 } from 'lucide-react';
import type { Project } from '../types/portfolio';

interface CaseStudyModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, isOpen, onClose }) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!project || !project.caseStudyContent) return null;

  const content = project.caseStudyContent;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#020617]/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-2xl bg-background-secondary border border-primary-blue/30 rounded-2xl shadow-blue-glow overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-border-primary/50 flex justify-between items-center bg-background-primary/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-blue/20 text-primary-blue flex items-center justify-center border border-primary-blue/30 shadow-[0_0_15px_rgba(37,119,255,0.2)]">
                  <Rocket size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-text-primary tracking-wide">PROJECT OVERVIEW</h2>
                  <p className="text-xs text-primary-blue font-medium uppercase tracking-wider">{project.title}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-text-muted hover:text-white flex items-center justify-center transition-colors border border-white/5 hover:border-white/20"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar flex flex-col gap-8">
              
              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Problem */}
                <div className="bg-background-primary/40 border border-red-500/10 rounded-xl p-5 flex flex-col gap-3 relative overflow-hidden group hover:border-red-500/30 transition-colors">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-bl-full -z-10 group-hover:bg-red-500/10 transition-colors"></div>
                  <div className="flex items-center gap-2 text-red-400">
                    <AlertCircle size={18} />
                    <h3 className="font-bold text-sm tracking-widest uppercase">Problem</h3>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {content.problem}
                  </p>
                </div>

                {/* Solution */}
                <div className="bg-background-primary/40 border border-green-500/10 rounded-xl p-5 flex flex-col gap-3 relative overflow-hidden group hover:border-green-500/30 transition-colors">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-bl-full -z-10 group-hover:bg-green-500/10 transition-colors"></div>
                  <div className="flex items-center gap-2 text-green-400">
                    <Lightbulb size={18} />
                    <h3 className="font-bold text-sm tracking-widest uppercase">Solution</h3>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {content.solution}
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary-blue/30 to-transparent"></div>

              {/* My Contribution */}
              <div className="flex flex-col gap-4">
                <h3 className="font-bold text-sm tracking-widest uppercase text-text-muted flex items-center gap-2">
                  <Code2 size={16} className="text-primary-blue" /> My Contribution
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {content.contributions.map((item, idx) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + (idx * 0.1) }}
                      key={idx} 
                      className="flex items-center gap-3 bg-white/5 border border-white/5 rounded-lg p-3 hover:bg-primary-blue/10 hover:border-primary-blue/30 transition-colors group"
                    >
                      <CheckCircle2 size={16} className="text-primary-blue group-hover:text-cyan-400 transition-colors" />
                      <span className="text-sm font-medium text-text-primary">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mt-2 bg-primary-blue/5 border border-primary-blue/20 rounded-xl p-5 flex flex-col items-center justify-center text-center gap-2">
                <span className="text-xs font-bold text-primary-blue uppercase tracking-widest">Tech Stack</span>
                <p className="text-text-primary font-medium tracking-wide">
                  {content.techStack}
                </p>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
