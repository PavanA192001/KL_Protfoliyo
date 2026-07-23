import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { motion } from 'framer-motion';
import {
  SiReact, SiTypescript, SiHtml5, SiVite,
  SiDotnet, SiFastapi, SiJsonwebtokens, SiSwagger,
  SiPostgresql, SiSqlite, SiMongodb,
  SiGithub, SiPostman
} from 'react-icons/si';
import { TbApi, TbApiApp } from 'react-icons/tb';
import { FaDatabase, FaUserShield, FaCss3, FaWindows } from 'react-icons/fa';
import { DiVisualstudio } from 'react-icons/di';
import { MdDevices } from 'react-icons/md';
import { FaServer } from 'react-icons/fa';

const iconMap: Record<string, React.ReactNode> = {
  SiReact: <SiReact size={28} className="text-[#61DAFB]" />,
  SiTypescript: <SiTypescript size={28} className="text-[#3178C6]" />,
  SiHtml5: <SiHtml5 size={28} className="text-[#E34F26]" />,
  FaCss3: <FaCss3 size={28} className="text-[#1572B6]" />,
  SiVite: <SiVite size={28} className="text-[#646CFF]" />,
  SiDotnet: <SiDotnet size={28} className="text-[#512BD4]" />,
  SiFastapi: <SiFastapi size={28} className="text-[#009688]" />,
  TbApi: <TbApi size={28} className="text-text-primary" />,
  SiJsonwebtokens: <SiJsonwebtokens size={28} className="text-[#000000] dark:text-white" />,
  SiSwagger: <SiSwagger size={28} className="text-[#85EA2D]" />,
  SiPostgresql: <SiPostgresql size={28} className="text-[#4169E1]" />,
  SiSqlite: <SiSqlite size={28} className="text-[#003B57]" />,
  SiMongodb: <SiMongodb size={28} className="text-[#47A248]" />,
  SiGithub: <SiGithub size={28} className="text-[#181717] dark:text-white" />,
  FaWindows: <FaWindows size={28} className="text-[#007ACC]" />,
  DiVisualstudio: <DiVisualstudio size={28} className="text-[#5C2D91]" />,
  SiPostman: <SiPostman size={28} className="text-[#FF6C37]" />,
  FaServer: <FaServer size={28} className="text-[#005B9A]" />,
  FaDatabase: <FaDatabase size={28} className="text-text-primary" />,
  FaUserShield: <FaUserShield size={28} className="text-text-primary" />,
  TbApiApp: <TbApiApp size={28} className="text-text-primary" />,
  MdDevices: <MdDevices size={28} className="text-text-primary" />
};

export const TechnicalSkills: React.FC = () => {
  return (
    <section id="skills" className="py-20 max-w-[1500px] mx-auto px-4 md:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="portfolio-card p-6 md:p-8"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="w-2 h-2 rounded-full bg-primary-blue shadow-blue-glow"></div>
          <h2 className="text-2xl font-bold">Technical Skills</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
          {portfolioData.skillCategories.map((category) => (
            <div key={category.title} className="flex flex-col">
              <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4 border-b border-border-primary pb-2">{category.title}</h3>
              <div className="flex flex-wrap gap-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col items-center gap-2 group cursor-pointer">
                    <div className="w-14 h-14 rounded-xl bg-background-secondary border border-border-primary flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-primary-blue group-hover:shadow-blue-glow">
                      {iconMap[skill.icon] || <FaDatabase size={28} />}
                    </div>
                    <span className="text-xs text-text-secondary text-center max-w-[60px] leading-tight group-hover:text-primary-blue transition-colors">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
