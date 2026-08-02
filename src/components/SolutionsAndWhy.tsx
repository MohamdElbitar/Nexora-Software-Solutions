import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Target, CheckCircle2 } from 'lucide-react';

export default function SolutionsAndWhy() {
  const { t } = useLanguage();

  return (
    <section id="solutions" className="py-24 bg-nexora-bg-secondary/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Solutions */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-bold tracking-wider text-nexora-primary uppercase mb-3"
            >
              {t.solutions.title}
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl font-bold mb-10"
            >
              {t.solutions.subtitle}
            </motion.h3>

            <div className="flex flex-col gap-4">
              {t.solutions.list.map((solution, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-nexora-card border border-nexora-border hover:border-nexora-primary/30 transition-colors"
                >
                  <div className="p-2 bg-nexora-primary/10 rounded-lg text-nexora-primary">
                    <Target className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-nexora-text">{solution}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Why Us */}
          <div className="lg:pl-8">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-bold tracking-wider text-nexora-secondary uppercase mb-3"
            >
              {t.whyUs.title}
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl font-bold mb-10"
            >
              {t.whyUs.subtitle}
            </motion.h3>

            <div className="grid sm:grid-cols-2 gap-6">
              {t.whyUs.list.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-nexora-text-muted leading-relaxed">{reason}</span>
                </motion.div>
              ))}
            </div>
            
            {/* Abstract Decorative Element */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 h-40 rounded-2xl bg-gradient-to-br from-nexora-card to-nexora-bg border border-nexora-border p-6 relative overflow-hidden flex items-end justify-end"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-nexora-primary/20 via-transparent to-transparent"></div>
              <div className="text-right z-10">
                <p className="text-sm font-medium text-nexora-text-muted uppercase tracking-widest mb-1">Nexora Software</p>
                <div className="flex gap-2">
                  <div className="w-8 h-1 bg-nexora-primary rounded-full"></div>
                  <div className="w-4 h-1 bg-nexora-secondary rounded-full"></div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
