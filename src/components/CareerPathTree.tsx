import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Briefcase, Code2 } from 'lucide-react';

type NodeType = 'heading' | 'card';

interface Milestone {
  id: string;
  type: NodeType;
  section?: string;
  title: string;
  subtitle?: string;
  date?: string;
  score?: string;
  icon?: React.ReactNode;
  width?: string;
  glow?: string;
  isLeft?: boolean;
}

const milestones: Milestone[] = [
  // --- JOURNEY SECTION ---
  {
    id: 'heading-journey',
    type: 'heading',
    section: 'journey',
    title: 'My Journey',
    subtitle: 'PROFESSIONAL JOURNEY',
    isLeft: true
  },
  {
    id: 'card-2026',
    type: 'card',
    title: 'Built enterprise and industrial automation solutions',
    date: '2026',
    icon: <Code2 size={24} />,
    width: 'max-w-[520px]',
    glow: 'shadow-[0_0_30px_rgba(37,119,255,0.4)] border-primary-blue',
    isLeft: true
  },
  {
    id: 'card-nov-2025',
    type: 'card',
    title: 'Joined Indxo AI Pvt. Ltd.',
    date: 'Nov 2025',
    icon: <Briefcase size={22} />,
    width: 'max-w-[490px]',
    glow: 'shadow-[0_0_25px_rgba(37,119,255,0.3)] border-primary-blue/80',
    isLeft: false
  },
  {
    id: 'card-2025',
    type: 'card',
    title: 'Graduated with CGPA 8.9',
    date: '2025',
    icon: <GraduationCap size={20} />,
    width: 'max-w-[460px]',
    glow: 'shadow-[0_0_20px_rgba(37,119,255,0.25)] border-primary-blue/70',
    isLeft: true
  },
  
  // --- CERTIFICATIONS SECTION ---
  {
    id: 'heading-certifications',
    type: 'heading',
    section: 'certificates',
    title: 'Certifications',
    subtitle: 'PROFESSIONAL LEARNING',
    isLeft: true
  },
  {
    id: 'card-python',
    type: 'card',
    title: 'Python for Everybody',
    subtitle: 'Coursera',
    date: '2024',
    icon: <Award size={20} />,
    width: 'max-w-[430px]',
    glow: 'shadow-[0_0_15px_rgba(37,119,255,0.2)] border-primary-blue/60',
    isLeft: false
  },
  {
    id: 'card-java',
    type: 'card',
    title: 'Java Full Stack Development',
    subtitle: 'JSpiders',
    icon: <Award size={18} />,
    width: 'max-w-[410px]',
    glow: 'shadow-[0_0_12px_rgba(37,119,255,0.15)] border-primary-blue/50',
    isLeft: true
  },

  // --- EDUCATION SECTION ---
  {
    id: 'heading-education',
    type: 'heading',
    section: 'education',
    title: 'Education',
    subtitle: 'ACADEMIC FOUNDATION',
    isLeft: true
  },
  {
    id: 'card-bca',
    type: 'card',
    title: 'Bachelor of Computer Applications',
    subtitle: 'Seshadripuram Degree College, Mysore',
    date: '2022–2025',
    score: 'CGPA: 8.9',
    icon: <GraduationCap size={18} />,
    width: 'max-w-[390px]',
    glow: 'shadow-[0_0_10px_rgba(37,119,255,0.1)] border-primary-blue/40',
    isLeft: false
  },
  {
    id: 'card-puc',
    type: 'card',
    title: 'Pre-University Course',
    subtitle: 'Government PU College, Kodagu',
    date: '2022',
    score: 'Percentage: 77%',
    icon: <GraduationCap size={16} />,
    width: 'max-w-[365px]',
    glow: 'shadow-[0_0_8px_rgba(37,119,255,0.08)] border-primary-blue/30',
    isLeft: true
  },
  {
    id: 'card-sslc',
    type: 'card',
    title: 'SSLC',
    subtitle: 'St Joseph High School, Somwarpet',
    date: '2020',
    score: 'Percentage: 80%',
    icon: <GraduationCap size={14} />,
    width: 'max-w-[340px]',
    glow: 'shadow-[0_0_5px_rgba(37,119,255,0.05)] border-primary-blue/20',
    isLeft: false
  }
];

export const CareerPathTree: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const milestoneRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 });
  const [trunkX, setTrunkX] = useState(0);
  const [nodePositions, setNodePositions] = useState<Record<string, { x: number, y: number, isLeft: boolean, type: string, rightEdge: number, leftEdge: number }>>({});

  useLayoutEffect(() => {
    const measureAndBuildPaths = () => {
      if (!containerRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const containerWidth = containerRect.width;
      const containerHeight = containerRect.height;
      
      const isMobile = window.innerWidth < 768;
      // Define central trunk position
      const calcTrunkX = isMobile ? 28 : containerWidth / 2;
      
      setSvgDimensions({ width: containerWidth, height: containerHeight });
      setTrunkX(calcTrunkX);

      const nodes = containerRef.current.querySelectorAll('[data-node-id]');
      const newPositions: Record<string, { x: number, y: number, isLeft: boolean, type: string, rightEdge: number, leftEdge: number }> = {};
      
      nodes.forEach((node) => {
        const id = node.getAttribute('data-node-id');
        const isLeft = node.getAttribute('data-is-left') === 'true';
        const type = node.getAttribute('data-type') || 'card';
        if (id) {
          const rect = node.getBoundingClientRect();
          newPositions[id] = {
            x: rect.left - containerRect.left + rect.width / 2,
            y: rect.top - containerRect.top + rect.height / 2,
            isLeft,
            type,
            leftEdge: rect.left - containerRect.left,
            rightEdge: rect.right - containerRect.left
          };
        }
      });

      setNodePositions(newPositions);
    };

    const calculate = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          measureAndBuildPaths();
        });
      });
    };

    calculate();

    const observer = new ResizeObserver(calculate);

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    milestoneRefs.current.forEach((element) => {
      if (element) observer.observe(element);
    });

    window.addEventListener("resize", calculate);

    if (document.fonts) {
      document.fonts.ready.then(calculate);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", calculate);
    };
  }, []);

  // Calculate Trunk Path
  const positionsArray = Object.values(nodePositions);
  const firstY = positionsArray.length > 0 ? Math.min(...positionsArray.map(p => p.y)) : 0;
  const lastY = positionsArray.length > 0 ? Math.max(...positionsArray.map(p => p.y)) : 0;
  const trunkPath = `M ${trunkX} ${firstY} C ${trunkX} ${firstY + 80}, ${trunkX} ${lastY - 80}, ${trunkX} ${lastY}`;

  return (
    <div ref={containerRef} className="relative w-full max-w-[1500px] mx-auto px-4 md:px-6 lg:px-8 py-20 overflow-visible">
      
      {/* SVG Timeline Layer */}
      {svgDimensions.width > 0 && (
        <svg 
          className="absolute inset-0 z-[1] pointer-events-none overflow-visible"
          width={svgDimensions.width}
          height={svgDimensions.height}
          viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
        <defs>
          <filter id="timelineGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="timelineGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="50%" stopColor="#2477ff" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
        </defs>

        {/* Main Trunk */}
        {positionsArray.length > 0 && (
          <path
            d={trunkPath}
            stroke="#ffffff"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        )}

        {/* Branches and Nodes */}
        {milestones.map((item) => {
          const pos = nodePositions[item.id];
          if (!pos) return null;

          if (item.type === 'heading') {
            return (
              <g key={`node-${item.id}`}>
                <circle
                  cx={trunkX}
                  cy={pos.y}
                  r="11"
                  fill="#020817"
                  stroke="#60a5fa"
                  strokeWidth="3"
                />
              </g>
            );
          }

          const isMobile = window.innerWidth < 768;
          let branchPath = '';

          // Determine connection point on card
          if (isMobile) {
            // Card is always on the right on mobile
            const startX = trunkX;
            const endX = pos.leftEdge;
            const controlOffset = Math.max(20, Math.abs(endX - startX) * 0.35);
            branchPath = `M ${startX} ${pos.y} C ${startX + controlOffset} ${pos.y}, ${endX - controlOffset} ${pos.y}, ${endX} ${pos.y}`;
          } else {
            if (pos.isLeft) {
              const startX = trunkX;
              const endX = pos.rightEdge;
              const controlOffset = Math.max(60, Math.abs(startX - endX) * 0.35);
              branchPath = `M ${startX} ${pos.y} C ${startX - controlOffset} ${pos.y}, ${endX + controlOffset} ${pos.y}, ${endX} ${pos.y}`;
            } else {
              const startX = trunkX;
              const endX = pos.leftEdge;
              const controlOffset = Math.max(60, Math.abs(endX - startX) * 0.35);
              branchPath = `M ${startX} ${pos.y} C ${startX + controlOffset} ${pos.y}, ${endX - controlOffset} ${pos.y}, ${endX} ${pos.y}`;
            }
          }

          return (
            <g key={`branch-group-${item.id}`}>
              <path
                d={branchPath}
                stroke="#ffffff"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx={trunkX}
                cy={pos.y}
                r="8"
                fill="#020817"
                stroke="#ffffff"
                strokeWidth="2.5"
              />
            </g>
          );
        })}
      </svg>
      )}

      <div className="flex flex-col gap-[64px] md:gap-[90px] lg:gap-[120px] relative z-[2] w-full">
        {milestones.map((item, idx) => {
          const isMobile = window.innerWidth < 768;
          const isLeft = isMobile ? false : item.isLeft;

          if (item.type === 'heading') {
            return (
              <section 
                key={item.id} 
                id={item.section}
                className="scroll-mt-24 w-full flex items-center justify-start md:justify-center relative"
                ref={(el) => { milestoneRefs.current[idx] = el as unknown as HTMLDivElement; }}
              >
                {/* Heading Checkpoint Anchor (Invisible DOM anchor for SVG) */}
                <div 
                  data-node-id={item.id} 
                  data-type="heading"
                  className={`absolute ${isMobile ? 'left-[28px]' : 'left-1/2'} -translate-x-1/2 w-[24px] h-[24px] opacity-0`}
                ></div>

                <div className="ml-[64px] md:ml-0 md:bg-background-primary md:px-8 py-2 md:border md:border-primary-blue/30 md:rounded-full md:shadow-blue-glow flex flex-col items-start md:items-center">
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary-blue mb-1">
                    {item.subtitle}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-text-primary">
                    {item.title}
                  </h2>
                </div>
              </section>
            );
          }

          return (
            <div 
              key={item.id} 
              className={`w-full flex items-center relative ${isLeft ? 'md:justify-start' : 'md:justify-end'}`}
              ref={(el) => { milestoneRefs.current[idx] = el; }}
            >
              {/* Card Container - serves as the bounding box for paths */}
              <motion.div 
                data-node-id={item.id}
                data-is-left={item.isLeft}
                data-type="card"
                initial={{ opacity: 0, x: isMobile ? 30 : (isLeft ? -30 : 30) }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 + 0.1 }}
                className={`w-full ml-[64px] md:ml-0 md:w-1/2 flex ${isLeft ? 'md:pr-[60px] md:justify-end' : 'md:pl-[60px] md:justify-start'}`}
              >
                <div className={`w-full ${item.width} bg-background-secondary border rounded-2xl p-5 md:p-6 transition-all duration-300 ${item.glow} hover:-translate-y-1 group`}>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-background-primary border border-primary-blue/20 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue/10 transition-colors">
                        {item.icon}
                      </div>
                      
                      {item.score && (
                        <span className="inline-block px-2.5 py-1 bg-primary-blue/10 border border-primary-blue/30 text-primary-blue text-[11px] font-bold rounded-lg whitespace-nowrap">
                          {item.score}
                        </span>
                      )}
                    </div>
                    
                    <div>
                      {item.date && (
                        <span className="inline-block px-2 py-0.5 bg-primary-blue/10 text-primary-blue text-xs font-bold rounded mb-2">
                          {item.date}
                        </span>
                      )}
                      <h3 className="text-base md:text-lg font-bold text-text-primary leading-snug mb-1 group-hover:text-primary-blue transition-colors">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <p className="text-sm font-medium text-text-secondary">{item.subtitle}</p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
