import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCode, FaLightbulb, FaRocket, FaHeart } from 'react-icons/fa';
import { personalInfo } from '../data/portfolio';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const personalHighlights = [
    {
      icon: FaCode,
      title: 'Passionate Developer',
      description: 'I love turning complex problems into simple, beautiful, and intuitive solutions. Coding is not just my profession, it\'s my passion.',
      color: 'from-accent-blue to-accent-purple',
    },
    {
      icon: FaLightbulb,
      title: 'Innovation Driven',
      description: 'Always exploring new technologies and pushing boundaries. I believe in creating solutions that make a real impact.',
      color: 'from-accent-purple to-accent-cyan',
    },
    {
      icon: FaRocket,
      title: 'Continuous Learner',
      description: 'The tech world evolves rapidly, and so do I. I\'m constantly learning and adapting to stay ahead of the curve.',
      color: 'from-accent-cyan to-accent-blue',
    },
    {
      icon: FaHeart,
      title: 'Team Player',
      description: 'I thrive in collaborative environments and believe that great products are built by great teams working together.',
      color: 'from-accent-blue to-accent-purple',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/10 via-transparent to-accent-cyan/10 pointer-events-none" />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-12 text-center"
          >
            <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">
              About
            </span>
            <span className="text-white"> Me</span>
          </motion.h2>
          
          {/* Main About Content */}
          <div className="bg-dark-secondary/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl border border-dark-accent hover:border-accent-blue/50 transition-all mb-12">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-300 text-lg md:text-xl leading-relaxed mb-6"
            >
              {personalInfo.objective}
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed"
            >
              When I'm not coding, you'll find me exploring the latest AI trends, contributing to open-source projects, or working on side projects that challenge my skills. I'm always excited to take on new challenges and collaborate with like-minded developers to build something amazing.
            </motion.p>
          </div>

          {/* Personal Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {personalHighlights.map((highlight, index) => {
              const Icon = highlight.icon;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group relative"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${highlight.color} opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300 rounded-2xl`} />
                  
                  <div className="relative bg-dark-secondary/80 backdrop-blur-sm rounded-2xl p-6 border border-dark-accent group-hover:border-accent-blue/50 transition-all h-full">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${highlight.color} flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-cyan transition-colors">
                      {highlight.title}
                    </h3>
                    
                    <p className="text-gray-400 leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

