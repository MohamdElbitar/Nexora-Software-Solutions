import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Process() {
  const { t } = useLanguage();

  return (
    <section id="process" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-wider text-nexora-secondary uppercase mb-3"
          >
            {t.process.title}
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold"
          >
            {t.process.subtitle}
          </motion.h3>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-nexora-border -translate-y-1/2 hidden lg:block"></div>
          
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {t.process.steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative flex flex-col items-center lg:text-center group"
              >
                {/* Number Circle */}
                <div className="w-16 h-16 rounded-full bg-nexora-card border-2 border-nexora-primary text-nexora-text flex items-center justify-center text-xl font-bold mb-6 group-hover:bg-nexora-primary group-hover:text-white transition-colors duration-300 z-10 relative">
                  {index + 1}
                  {/* Subtle Glow */}
                  <div className="absolute inset-0 rounded-full bg-nexora-primary/50 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                </div>
                
                <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                <p className="text-sm text-nexora-text-muted leading-relaxed text-center lg:max-w-[200px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
