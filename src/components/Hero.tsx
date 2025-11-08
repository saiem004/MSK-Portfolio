import { motion } from 'framer-motion';
import { FaLinkedin, FaEnvelope, FaArrowRight, FaBrain, FaMobileAlt, FaCode, FaGithub } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';
import { personalInfo } from '../data/portfolio';

const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 via-transparent to-accent-purple/20 animate-pulse" />
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => {
          const randomX = Math.random() * 100;
          const randomY = Math.random() * 100;
          const randomDelay = Math.random() * 2;
          const randomDuration = Math.random() * 3 + 2;
          
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-accent-cyan rounded-full"
              style={{
                left: `${randomX}%`,
                top: `${randomY}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: randomDuration,
                repeat: Infinity,
                delay: randomDelay,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="container mx-auto text-center relative z-10"
      >
        {/* Avatar */}
        <motion.div
          variants={itemVariants}
          className="mb-8 flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="relative"
          >
            {/* Animated gradient glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan rounded-full blur-xl opacity-50 animate-pulse" />
            <div className="absolute inset-0 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan rounded-full blur-2xl opacity-30 animate-pulse" style={{ animationDelay: '0.5s' }} />
            
            {/* Avatar image with enhanced styling */}
            <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-dark-secondary shadow-2xl overflow-hidden bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 p-1">
              <img
                src={personalInfo.avatar}
                alt={personalInfo.name}
                className="w-full h-full rounded-full object-cover"
                onError={(e) => {
                  // Fallback to a gradient avatar if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent && !parent.querySelector('.avatar-fallback')) {
                    const fallback = document.createElement('div');
                    fallback.className = 'avatar-fallback absolute inset-0 rounded-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan flex items-center justify-center text-white text-4xl font-bold';
                    fallback.textContent = personalInfo.name.split(' ').map(n => n[0]).join('');
                    parent.appendChild(fallback);
                  }
                }}
              />
            </div>
            
            {/* Decorative ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-accent-cyan/30"
            />
          </motion.div>
        </motion.div>

        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 bg-dark-secondary/80 backdrop-blur-sm border border-accent-blue/30 rounded-full mb-6"
        >
          <span className="w-2 h-2 bg-accent-cyan rounded-full animate-pulse" />
          <span className="text-sm text-gray-300">Available for Projects</span>
        </motion.div>

        {/* Main heading with gradient */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent animate-gradient">
            {personalInfo.name.split(' ').map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="inline-block mr-2"
              >
                {word}
              </motion.span>
            ))}
          </span>
        </motion.h1>
        
        {/* Title */}
        <motion.p
          variants={itemVariants}
          className="text-2xl md:text-3xl lg:text-4xl text-gray-300 mb-4 font-semibold"
        >
          {personalInfo.title}
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl lg:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto"
        >
          {personalInfo.tagline}
        </motion.p>
        
        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          {personalInfo.objective}
        </motion.p>

        {/* Service highlights */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          {[
            { icon: FaBrain, text: 'AI Development', color: 'from-accent-blue to-accent-purple' },
            { icon: FaMobileAlt, text: 'Mobile Apps', color: 'from-accent-purple to-accent-cyan' },
            { icon: FaCode, text: 'Web Solutions', color: 'from-accent-cyan to-accent-blue' },
          ].map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex items-center gap-3 px-6 py-3 bg-dark-secondary/80 backdrop-blur-sm border border-dark-accent rounded-xl hover:border-accent-blue/50 transition-all"
            >
              <div className={`p-2 rounded-lg bg-gradient-to-r ${service.color}`}>
                <service.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-300 font-medium">{service.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <motion.button
            onClick={() => scrollToSection('services')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-accent-blue to-accent-purple text-white rounded-xl font-semibold text-lg shadow-lg shadow-accent-blue/50 hover:shadow-xl hover:shadow-accent-blue/70 transition-all"
          >
            View Services
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
          
          <motion.a
            href={`mailto:${personalInfo.email}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-8 py-4 bg-dark-secondary border-2 border-accent-blue text-accent-blue rounded-xl font-semibold text-lg hover:bg-accent-blue hover:text-white transition-all"
          >
            <FaEnvelope /> Get In Touch
          </motion.a>
          
          <motion.a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-8 py-4 bg-dark-tertiary text-white rounded-xl font-semibold text-lg hover:bg-dark-accent transition-all"
          >
            <FaLinkedin /> LinkedIn
          </motion.a>
          
          <motion.a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-8 py-4 bg-dark-secondary border-2 border-gray-600 text-gray-300 rounded-xl font-semibold text-lg hover:border-accent-cyan hover:text-accent-cyan transition-all"
          >
            <FaGithub /> GitHub
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-sm text-gray-500">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-400"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

