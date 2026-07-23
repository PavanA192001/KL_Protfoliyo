import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export const ContactSection: React.FC = () => {

  return (
    <section id="contact" className="py-20 max-w-[1500px] mx-auto px-4 md:px-6 lg:px-8 scroll-mt-24">
      <div className="flex flex-col mb-12 text-center md:text-left">
        <h2 className="text-3xl font-bold mb-4 flex items-center justify-center md:justify-start gap-3">
          <div className="w-2 h-2 rounded-full bg-primary-blue shadow-blue-glow"></div>
          Let's Connect
        </h2>
        <p className="text-text-secondary max-w-2xl text-sm md:text-base">
          I'm open to software engineering opportunities, collaborations and discussions about building modern applications.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-12 lg:gap-24 max-w-2xl">
        {/* Left Side - Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-background-secondary border border-border-primary/50 flex items-center justify-center text-primary-blue shadow-sm">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted mb-1">Email</h3>
                <a href={`mailto:${portfolioData.personalInfo.email}`} className="text-lg font-bold text-text-primary hover:text-primary-blue transition-colors">
                  {portfolioData.personalInfo.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-background-secondary border border-border-primary/50 flex items-center justify-center text-primary-blue shadow-sm">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted mb-1">Phone</h3>
                <a href={`tel:${portfolioData.personalInfo.phone}`} className="text-lg font-bold text-text-primary hover:text-primary-blue transition-colors">
                  {portfolioData.personalInfo.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-xl bg-background-secondary border border-border-primary/50 flex items-center justify-center text-primary-blue shadow-sm">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted mb-1">Location</h3>
                <p className="text-lg font-bold text-text-primary">
                  {portfolioData.personalInfo.location}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-border-primary/50 my-2"></div>

          <div className="flex gap-4">
            <a 
              href={portfolioData.personalInfo.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-background-secondary border border-border-primary/50 flex items-center justify-center text-text-secondary hover:text-primary-blue hover:border-primary-blue/30 transition-all shadow-sm group"
            >
              <FaLinkedin size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href={portfolioData.personalInfo.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-background-secondary border border-border-primary/50 flex items-center justify-center text-text-secondary hover:text-primary-blue hover:border-primary-blue/30 transition-all shadow-sm group"
            >
              <FaGithub size={20} className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Right Side - Form (Hidden for now as requested) */}
        {/*
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          ... form content ...
        </motion.div>
        */}
      </div>
    </section>
  );
};
