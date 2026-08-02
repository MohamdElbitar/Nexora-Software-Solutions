import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Code, Lightbulb, TrendingUp } from 'lucide-react';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-wider text-nexora-primary uppercase mb-3">
              {t.about.title}
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              {t.about.headline}
            </h3>
            
            <div className="space-y-4 text-nexora-text-muted text-lg leading-relaxed mb-8">
              <p>{t.about.content1}</p>
              <p>{t.about.content2}</p>
              <p>{t.about.content3}</p>
            </div>
            
            <div className="inline-block px-6 py-3 rounded-lg bg-nexora-card border border-nexora-border font-medium text-nexora-text">
              <span className="text-gradient font-bold">{t.about.tagline}</span>
            </div>
          </motion.div>

          {/* Visual features instead of a generic photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6 relative"
          >
            {/* Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-nexora-primary/10 rounded-full blur-[80px] -z-10"></div>

            <div className="glass-card rounded-2xl p-6 flex flex-col gap-4 transform sm:translate-y-8">
              <div className="w-12 h-12 rounded-lg bg-nexora-primary/10 flex items-center justify-center text-nexora-primary">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold">Business Logic</h4>
              <p className="text-sm text-nexora-text-muted">We map your actual workflows before writing any code to ensure the solution fits perfectly.</p>
            </div>

            <div className="glass-card rounded-2xl p-6 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-lg bg-nexora-secondary/10 flex items-center justify-center text-nexora-secondary">
                <Code className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold">Clean Architecture</h4>
              <p className="text-sm text-nexora-text-muted">Built on robust frameworks ensuring security, performance, and long-term maintainability.</p>
            </div>

            <div className="glass-card rounded-2xl p-6 flex flex-col gap-4 sm:col-span-2 sm:w-[calc(50%-12px)] sm:mx-auto">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold">Sustainable Growth</h4>
              <p className="text-sm text-nexora-text-muted">Software designed to scale easily as your user base and business requirements grow.</p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
