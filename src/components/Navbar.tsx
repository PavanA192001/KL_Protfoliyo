import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Update active section based on scroll
      const sections = portfolioData.navigation.map(nav => nav.href.substring(1));
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background-primary/80 backdrop-blur-md border-b border-border-primary py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-[1500px] mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3 z-50">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-blue to-accent-cyan flex items-center justify-center font-bold text-white text-xl">
            AK
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">{portfolioData.personalInfo.name}</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          <ul className="flex items-center gap-6 text-sm font-medium">
            {portfolioData.navigation.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                  className={`transition-colors hover:text-primary-blue ${activeSection === item.href.substring(1) ? 'text-primary-blue' : 'text-text-secondary'}`}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4 z-50">
          <ThemeToggle />
          {/* Hire Me button hidden as requested
          <button 
            onClick={() => handleNavClick('#contact')}
            className="hidden md:flex items-center gap-2 bg-primary-blue hover:bg-secondary-blue text-white px-5 py-2 rounded-lg font-medium transition-colors"
          >
            Hire Me <Send size={16} />
          </button>
          */}
          
          <button 
            className="lg:hidden p-2 text-text-secondary hover:text-primary-blue"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-background-primary/95 backdrop-blur-lg border-b border-border-primary lg:hidden shadow-xl"
          >
            <ul className="flex flex-col py-4 px-6 gap-4">
              {portfolioData.navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                    className="block text-lg font-medium text-text-secondary hover:text-primary-blue"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              {/* Hire Me button hidden as requested
              <li>
                <button 
                  onClick={() => handleNavClick('#contact')}
                  className="w-full flex items-center justify-center gap-2 bg-primary-blue text-white px-5 py-3 rounded-lg font-medium mt-2"
                >
                  Hire Me <Send size={18} />
                </button>
              </li>
              */}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
