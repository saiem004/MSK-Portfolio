import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaHome, 
  FaUser, 
  FaBriefcase, 
  FaCode, 
  FaProjectDiagram, 
  FaTools, 
  FaEnvelope,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import { personalInfo } from '../data/portfolio';

const Header = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['hero', 'about', 'services', 'experience', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 300;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home', icon: FaHome },
    { id: 'about', label: 'About', icon: FaUser },
    { id: 'services', label: 'Services', icon: FaBriefcase },
    { id: 'experience', label: 'Experience', icon: FaCode },
    { id: 'projects', label: 'Projects', icon: FaProjectDiagram },
    { id: 'skills', label: 'Skills', icon: FaTools },
    { id: 'contact', label: 'Contact', icon: FaEnvelope },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Desktop Top Navigation - Minimalist */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`hidden lg:block fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-dark-secondary/90 backdrop-blur-xl border-b border-dark-accent shadow-lg' 
            : 'bg-transparent'
        }`}
      >
        <nav className="container mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('hero')}
              className="cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {personalInfo.name.split(' ').map(n => n[0]).join('')}
              </div>
            </motion.div>

            {/* Navigation Links - Minimalist */}
            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative px-4 py-2 rounded-lg transition-all group"
                  >
                    <div className={`flex items-center gap-2 transition-colors ${
                      isActive 
                        ? 'text-white' 
                        : 'text-gray-400 group-hover:text-accent-cyan'
                    }`}>
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium hidden xl:inline">{item.label}</span>
                    </div>
                    
                    {/* Active Indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-gradient-to-r from-accent-blue/20 via-accent-purple/20 to-accent-cyan/20 rounded-lg border border-accent-blue/50"
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30
                        }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Bottom Navigation */}
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-dark-secondary/95 backdrop-blur-xl border-t border-dark-accent shadow-2xl"
      >
        <div className="flex items-center justify-around px-1 ">
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                whileTap={{ scale: 0.9 }}
                className="relative flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all"
              >
                <div className={`transition-colors ${
                  isActive 
                    ? 'text-accent-cyan' 
                    : 'text-gray-500'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-xs font-medium transition-colors ${
                  isActive 
                    ? 'text-accent-cyan' 
                    : 'text-gray-500'
                }`}>
                  {item.label}
                </span>
                
                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeMobileNav"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent-cyan rounded-full"
                    initial={false}
                  />
                )}
              </motion.button>
            );
          })}
          
          {/* More Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all"
          >
            <div className={`transition-colors ${
              isMobileMenuOpen 
                ? 'text-accent-cyan' 
                : 'text-gray-500'
            }`}>
              {isMobileMenuOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
            </div>
            <span className="text-xs font-medium text-gray-500">More</span>
          </motion.button>
        </div>

        {/* Expanded Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-dark-accent"
            >
              <div className="flex flex-col gap-2 p-4">
                {navItems.slice(5).map((item, index) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => scrollToSection(item.id)}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 text-white border-l-4 border-accent-cyan'
                          : 'text-gray-300 hover:bg-dark-tertiary hover:text-accent-cyan'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Top Bar - Just Logo */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-dark-secondary/80 backdrop-blur-sm border-b border-dark-accent"
      >
        <div className="container mx-auto px-4 py-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('hero')}
            className="cursor-pointer inline-block"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center text-white font-bold shadow-lg">
              {personalInfo.name.split(' ').map(n => n[0]).join('')}
            </div>
          </motion.div>
        </div>
      </motion.header>
    </>
  );
};

export default Header;
