import React, { useMemo } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export const GitHubStats: React.FC = () => {
  const { githubStats } = portfolioData;

  // Generate dummy heatmap data for illustration
  const heatmapData = useMemo(() => {
    const weeks = 52;
    const days = 7;
    const data = [];
    for (let w = 0; w < weeks; w++) {
      const week = [];
      for (let d = 0; d < days; d++) {
        // Random intensity 0-4
        week.push(Math.floor(Math.random() * 5));
      }
      data.push(week);
    }
    return data;
  }, []);

  const getColorClass = (intensity: number) => {
    switch (intensity) {
      case 1: return 'bg-primary-blue/30';
      case 2: return 'bg-primary-blue/50';
      case 3: return 'bg-primary-blue/80';
      case 4: return 'bg-primary-blue';
      default: return 'bg-background-secondary border border-border-primary/50';
    }
  };

  return (
    <div className="portfolio-card p-6 md:p-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <FaGithub size={24} className="text-text-primary" />
          <h3 className="text-xl font-bold">GitHub Stats</h3>
          <div className="w-2 h-2 rounded-full bg-primary-blue shadow-blue-glow"></div>
        </div>
        <a 
          href={`https://github.com/${githubStats.username}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-primary-blue hover:text-secondary-blue text-sm font-medium flex items-center gap-1 group"
        >
          View Profile <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-text-primary">{githubStats.repositories}</span>
          <span className="text-xs text-text-secondary">Repositories</span>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-text-primary">{githubStats.commits}</span>
          <span className="text-xs text-text-secondary">Commits</span>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-text-primary">{githubStats.stars}</span>
          <span className="text-xs text-text-secondary">Stars</span>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-text-primary">{githubStats.contributions}</span>
          <span className="text-xs text-text-secondary flex flex-col">Contributions <span>(This year)</span></span>
        </div>
      </div>

      <div className="flex-grow flex flex-col justify-end overflow-hidden">
        <div className="flex justify-between text-xs text-text-secondary mb-2 pr-4">
          <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
        </div>
        <div className="flex gap-1 overflow-x-auto pb-2 custom-scrollbar">
          {heatmapData.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1 min-w-fit">
              {week.map((day, dIdx) => (
                <div 
                  key={`${wIdx}-${dIdx}`} 
                  className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm ${getColorClass(day)} transition-colors hover:ring-1 hover:ring-primary-blue`}
                  title={`${day} contributions`}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs text-text-secondary mt-3">
          <span>Less</span>
          <div className="flex gap-1">
            <div className={`w-3 h-3 rounded-sm ${getColorClass(0)}`}></div>
            <div className={`w-3 h-3 rounded-sm ${getColorClass(1)}`}></div>
            <div className={`w-3 h-3 rounded-sm ${getColorClass(2)}`}></div>
            <div className={`w-3 h-3 rounded-sm ${getColorClass(3)}`}></div>
            <div className={`w-3 h-3 rounded-sm ${getColorClass(4)}`}></div>
          </div>
          <span>More</span>
        </div>
      </div>
    </div>
  );
};
