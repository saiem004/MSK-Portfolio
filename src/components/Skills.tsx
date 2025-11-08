import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaCode, 
  FaDatabase, 
  FaLaptopCode, 
  FaBrain, 
  FaTools,
  FaReact,
  FaNode,
  FaPython,
  FaJs,
  FaGitAlt,
  FaDocker,
  FaAws
} from 'react-icons/fa';
import { 
  SiMongodb, 
  SiPostgresql, 
  SiMysql, 
  SiTypescript, 
  SiTailwindcss,
  SiExpress,
  SiFastapi,
  SiTensorflow,
  SiVercel
} from 'react-icons/si';
import { skills } from '../data/portfolio';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Icon mapping for categories
  const categoryIcons: { [key: string]: JSX.Element } = {
    'Web Development': <FaCode className="w-6 h-6" />,
    'Databases': <FaDatabase className="w-6 h-6" />,
    'Programming Languages': <FaLaptopCode className="w-6 h-6" />,
    'Artificial Intelligence': <FaBrain className="w-6 h-6" />,
    'Tools & Technologies': <FaTools className="w-6 h-6" />,
  };

  // Icon mapping for specific technologies
  const techIcons: { [key: string]: JSX.Element } = {
    'React.js': <FaReact className="w-5 h-5" />,
    'Node.js': <FaNode className="w-5 h-5" />,
    'Python': <FaPython className="w-5 h-5" />,
    'JavaScript': <FaJs className="w-5 h-5" />,
    'TypeScript': <SiTypescript className="w-5 h-5" />,
    'MongoDB': <SiMongodb className="w-5 h-5" />,
    'PostgreSQL': <SiPostgresql className="w-5 h-5" />,
    'MySQL': <SiMysql className="w-5 h-5" />,
    'Express.js': <SiExpress className="w-5 h-5" />,
    'FastAPI': <SiFastapi className="w-5 h-5" />,
    'Tailwind CSS': <SiTailwindcss className="w-5 h-5" />,
    'Git': <FaGitAlt className="w-5 h-5" />,
    'Docker': <FaDocker className="w-5 h-5" />,
    'AWS': <FaAws className="w-5 h-5" />,
    'Vercel': <SiVercel className="w-5 h-5" />,
    'Machine Learning': <SiTensorflow className="w-5 h-5" />,
  };

  // Skill proficiency levels (for visual effect)
  const getSkillLevel = (skill: string): number => {
    const highLevel = ['React.js', 'JavaScript', 'Python', 'Node.js', 'TypeScript', 'MongoDB', 'Git'];
    const mediumLevel = ['Express.js', 'FastAPI', 'PostgreSQL', 'MySQL', 'Tailwind CSS', 'Machine Learning', 'Deep Learning'];
    
    if (highLevel.includes(skill)) return 90;
    if (mediumLevel.includes(skill)) return 75;
    return 65;
  };

  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 via-transparent to-accent-purple/10 pointer-events-none" />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">
              Technical
            </span>
            <span className="text-white"> Skills</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {skills.map((skillCategory, index) => {
            const categoryIcon = categoryIcons[skillCategory.category] || <FaCode className="w-6 h-6" />;
            
            return (
              <motion.div
                key={skillCategory.category}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative"
              >
                {/* Gradient border effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
                
                <div className="relative bg-dark-secondary/80 backdrop-blur-sm rounded-2xl p-8 border border-dark-accent group-hover:border-accent-blue/50 transition-all duration-300 h-full">
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {categoryIcon}
                    </div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-accent-cyan transition-colors">
                      {skillCategory.category}
                    </h3>
                  </div>

                  {/* Skills Grid */}
                  <div className="space-y-4">
                    {skillCategory.items.map((item, itemIndex) => {
                      const skillIcon = techIcons[item] || null;
                      const skillLevel = getSkillLevel(item);
                      
                      return (
                        <motion.div
                          key={item}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.4, delay: index * 0.1 + itemIndex * 0.05 }}
                          whileHover={{ x: 5, scale: 1.02 }}
                          className="group/item"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              {skillIcon && (
                                <div className="text-accent-cyan group-hover/item:scale-110 transition-transform">
                                  {skillIcon}
                                </div>
                              )}
                              <span className="text-gray-300 font-medium group-hover/item:text-white transition-colors">
                                {item}
                              </span>
                            </div>
                            <span className="text-xs text-gray-500 font-medium">{skillLevel}%</span>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="h-2 bg-dark-tertiary rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={inView ? { width: `${skillLevel}%` } : { width: 0 }}
                              transition={{ duration: 1, delay: index * 0.1 + itemIndex * 0.05, ease: "easeOut" }}
                              className="h-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan rounded-full relative"
                            >
                              <div className="absolute inset-0 bg-white/20 animate-pulse" />
                            </motion.div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-accent-purple/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Skills Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-4 p-8 bg-dark-secondary/50 backdrop-blur-sm rounded-2xl border border-dark-accent">
            <span className="text-gray-400 font-medium">Also experienced with:</span>
            {['REST APIs', 'GraphQL', 'CI/CD', 'Postman', 'Figma', 'JSON', 'HTML5', 'CSS3', 'Bootstrap', 'CNN', 'Zero-Shot Learning', 'Computer Vision'].map((tech, idx) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.9 + idx * 0.05 }}
                whileHover={{ scale: 1.1, y: -3 }}
                className="px-4 py-2 bg-dark-tertiary text-gray-300 rounded-lg text-sm font-medium hover:bg-accent-blue/20 hover:text-accent-cyan transition-all cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
