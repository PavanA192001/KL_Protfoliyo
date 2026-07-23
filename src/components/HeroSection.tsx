import React, { useState, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowRight, Download, Mail, Volume2, Square } from 'lucide-react';
import { motion } from 'framer-motion';
import heroVideo from "../assets/images/KL_ANIMATION.webm";
import heroPoster from "../assets/images/animaitaed_image.png";
import resumePdf from '../assets/resume/Anusha_KL.pdf';

export const HeroSection: React.FC = () => {
  const { personalInfo, statistics } = portfolioData;
  const [videoFailed, setVideoFailed] = useState(false);

  const prefersReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  const [isIntroductionPlaying, setIsIntroductionPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleIntroduction = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (isIntroductionPlaying) {
      video.pause();
      video.currentTime = 0;
      video.muted = true;
      setIsIntroductionPlaying(false);
      return;
    }

    try {
      video.pause();
      video.currentTime = 0;
      video.muted = false;
      video.volume = 1;

      await video.play();

      setIsIntroductionPlaying(true);
    } catch (error) {
      console.error("Unable to play introduction with audio:", error);
      video.muted = true;
      setIsIntroductionPlaying(false);
    }
  };

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-[100dvh] pt-24 pb-12 flex items-center max-w-[1500px] mx-auto px-4 md:px-6 lg:px-8">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex flex-col gap-6 order-2 md:order-1 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-blue/10 border border-primary-blue/30 text-primary-blue text-sm font-medium w-fit">
            <span className="font-mono">{`</>`}</span> {personalInfo.role}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-bold leading-tight">
            Hi, I'm <br />
            <span className="text-gradient">{personalInfo.name}</span>
          </h1>

          <p className="text-text-secondary text-lg leading-relaxed max-w-xl">
            {personalInfo.about}
          </p>

          <div className="flex flex-wrap gap-3 mt-2">
            {['React', 'ASP.NET Core', 'FastAPI', 'PostgreSQL'].map((tech) => (
              <span key={tech} className="px-4 py-2 rounded-lg bg-background-secondary border border-border-primary text-sm font-medium flex items-center gap-2">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 mt-6">
            <button
              onClick={() => handleNavClick('#projects')}
              className="bg-primary-blue hover:bg-secondary-blue text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all shadow-blue-glow hover:-translate-y-1"
            >
              View My Work <ArrowRight size={18} />
            </button>
            <a
              href={resumePdf}
              download="Anusha KL Resume.pdf"
              className="bg-transparent hover:bg-background-secondary border border-border-primary text-text-primary px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all hover:-translate-y-1"
            >
              <Download size={18} /> Download Resume
            </a>
            <button
              onClick={() => handleNavClick('#contact')}
              className="bg-transparent hover:bg-background-secondary border border-border-primary text-text-primary px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all hover:-translate-y-1"
            >
              <Mail size={18} /> Contact Me
            </button>
          </div>
        </motion.div>

        {/* Center Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-4 flex justify-center items-center order-1 md:order-2 lg:order-2 relative"
        >
          {/* Blue neon circular glow background */}
          <div className="absolute w-[80%] h-[80%] max-w-[400px] max-h-[400px] rounded-full bg-primary-blue/20 blur-[80px] z-0"></div>

          {/* Electric light trail ring placeholder */}
          <div className="absolute w-[75%] h-[75%] max-w-[380px] max-h-[380px] aspect-square rounded-full border border-primary-blue/30 z-0 animate-[spin_10s_linear_infinite]"></div>
          <div className="absolute w-[85%] h-[85%] max-w-[420px] max-h-[420px] aspect-square rounded-full border border-primary-blue/10 z-0 animate-[spin_15s_linear_infinite_reverse]"></div>

          {/* Floating particles */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center">
            <div className="relative w-full h-full max-w-[400px]">
              <motion.div animate={{ y: [-10, 10] }} transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} className="absolute top-[20%] left-[10%] w-2 h-2 rounded-full bg-primary-blue/60 blur-[1px]"></motion.div>
              <motion.div animate={{ y: [15, -15] }} transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 1 }} className="absolute top-[60%] right-[10%] w-3 h-3 rounded-full bg-light-blue/50 blur-[2px]"></motion.div>
              <motion.div animate={{ y: [-8, 8] }} transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 2 }} className="absolute top-[40%] right-[5%] w-1.5 h-1.5 rounded-full bg-cyan-accent/70"></motion.div>
              <motion.div animate={{ y: [12, -12] }} transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.5 }} className="absolute bottom-[20%] left-[15%] w-2.5 h-2.5 rounded-full bg-primary-blue/40 blur-[1px]"></motion.div>
            </div>
          </div>

          <div className="hero-character-wrapper z-10 w-full pt-8">
            {prefersReducedMotion || videoFailed ? (
              <img
                src={heroPoster}
                alt="Anusha K L"
                className="hero-character-image"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="350" height="460" viewBox="0 0 350 460"><rect width="350" height="460" fill="%230a1424"/><path d="M175 130c-30.3 0-55 24.7-55 55s24.7 55 55 55 55-24.7 55-55-24.7-55-55-55zm0 130c-46.7 0-140 23.4-140 70v40h280v-40c0-46.6-93.3-70-140-70z" fill="%231e3a8a"/></svg>';
                }}
              />
            ) : (
              <video
                ref={videoRef}
                className="hero-character-video"
                src={heroVideo}
                poster={heroPoster}
                autoPlay
                muted
                playsInline
                preload="auto"
                controls={false}
                disablePictureInPicture
                controlsList="nodownload noplaybackrate nofullscreen"
                aria-label="Animated introduction of Anusha K L"
                onError={() => setVideoFailed(true)}
                onEnded={(event) => {
                  event.currentTarget.pause();
                  event.currentTarget.muted = true;
                  setIsIntroductionPlaying(false);
                }}
              />
            )}
          </div>

          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 w-full flex justify-center">
            <button
              type="button"
              onClick={toggleIntroduction}
              aria-label={
                isIntroductionPlaying
                  ? "Stop Anusha's introduction"
                  : "Play Anusha's introduction with audio"
              }
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-background-primary/80 backdrop-blur-sm border border-primary-blue/40 text-text-primary hover:text-white hover:bg-primary-blue/20 hover:border-primary-blue transition-all shadow-[0_4px_20px_rgba(37,119,255,0.15)] hover:shadow-blue-glow focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 focus:ring-offset-background-primary min-w-[44px] min-h-[44px]"
            >
              {isIntroductionPlaying ? (
                <>
                  <Square size={16} className="text-primary-blue group-hover:text-white" />
                  <span className="text-sm font-medium">Stop Introduction</span>
                </>
              ) : (
                <>
                  <Volume2 size={16} className="text-primary-blue group-hover:text-white" />
                  <span className="text-sm font-medium">Play Introduction</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Right Statistics */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="lg:col-span-3 flex flex-col gap-4 order-3 lg:order-3 md:col-span-2 lg:col-span-3"
        >
          {statistics.map((stat, idx) => (
            <div key={idx} className="portfolio-card p-6 flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue group-hover:scale-110 transition-transform">
                {/* Fallback icons */}
                {stat.icon === 'briefcase' && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>}
                {stat.icon === 'code' && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>}
                {stat.icon === 'shield' && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>}
              </div>
              <div>
                <div className="text-3xl font-bold text-text-primary">{stat.value}</div>
                <div className="text-sm text-text-secondary">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
