import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function CapabilitiesAndTech() {
  const { t } = useLanguage();

  const technologies = [
    'PHP', 'Laravel', 'JavaScript', 'TypeScript', 'React',
    'MySQL', 'PostgreSQL', 'MongoDB', 'Redis',
    'REST APIs', 'Git', 'Docker', 'Cloudflare'
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Capabilities */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold"
            >
              {t.capabilities.title}
            </motion.h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {t.capabilities.tags.map((tag, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="px-6 py-3 rounded-full bg-nexora-card border border-nexora-border text-nexora-text font-medium hover:border-nexora-primary/50 transition-colors cursor-default"
              >
                {tag}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technologies Grid */}
        <div className="relative">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-64 bg-nexora-secondary/10 rounded-full blur-[100px] -z-10"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-center justify-center p-4 h-20 rounded-xl bg-nexora-bg-secondary border border-nexora-border/50 text-nexora-text-muted hover:text-nexora-text hover:border-nexora-border transition-all hover:bg-nexora-card"
              >
                <span className="font-semibold tracking-wide">{tech}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
