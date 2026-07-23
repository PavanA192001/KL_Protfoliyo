import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border-primary bg-background-secondary py-8 mt-12">
      <div className="max-w-[1500px] mx-auto px-4 md:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-secondary">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-primary-blue to-accent-cyan flex items-center justify-center font-bold text-white text-sm">
            AK
          </div>
          <span className="font-bold text-text-primary">{portfolioData.personalInfo.name}</span>
        </div>
        
        <div className="text-center">
          &copy; 2026 {portfolioData.personalInfo.name}. All rights reserved.
        </div>
        
        <div className="flex items-center gap-1">
          Built with <span className="text-red-500">♥</span> using React & Tailwind CSS
        </div>
      </div>
    </footer>
  );
};
