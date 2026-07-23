import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { useTheme } from '../hooks/useTheme';

export const TechRadar: React.FC = () => {
  const { radarData } = portfolioData;
  const { theme } = useTheme();
  
  const isDark = theme === 'dark';
  const gridColor = isDark ? '#1e293b' : '#cbd5e1';
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const strokeColor = isDark ? '#3b82f6' : '#2563eb';
  const fillColor = isDark ? '#3b82f6' : '#2563eb';

  return (
    <div className="portfolio-card p-6 md:p-8 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <h3 className="text-xl font-bold">Tech I Love</h3>
      </div>
      
      <div className="flex-grow w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
            <PolarGrid stroke={gridColor} />
            <PolarAngleAxis 
              dataKey="subject" 
              tick={{ fill: textColor, fontSize: 12 }} 
            />
            <Radar
              name="Skills"
              dataKey="A"
              stroke={strokeColor}
              fill={fillColor}
              fillOpacity={0.4}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
