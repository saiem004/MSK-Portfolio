import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { education } from '../data/portfolio';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="education" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          <span className="text-accent-blue">Education</span>
        </motion.h2>

        <div ref={ref} className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-dark-secondary rounded-lg p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="text-accent-blue text-2xl">
                  <FaGraduationCap />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-accent-cyan mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-gray-300 mb-2">{edu.institution}</p>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <span className="text-gray-400">{edu.period}</span>
                    {edu.details && (
                      <span className="text-accent-purple font-semibold">{edu.details}</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

