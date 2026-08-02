import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft, Code2, Database, Layout } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t, isRtl } = useLanguage();
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-nexora-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-50"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-nexora-secondary/20 rounded-full blur-[100px] mix-blend-screen opacity-50"></div>
        
        {/* Soft Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-nexora-card border border-nexora-border mb-6">
              <span className="w-2 h-2 rounded-full bg-nexora-primary animate-pulse"></span>
              <span className="text-xs font-medium text-nexora-text-muted">{t.hero.tagline}</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              {t.hero.headline.split(' ').map((word, i) => (
                <span key={i} className={i > 1 && i < 5 ? "text-gradient" : ""}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            
            <p className="text-lg text-nexora-text-muted mb-8 leading-relaxed max-w-xl">
              {t.hero.supporting}
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <a 
                href="#contact" 
                className="flex items-center gap-2 bg-nexora-primary hover:bg-nexora-secondary text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:shadow-[0_0_20px_rgba(14,165,233,0.4)]"
              >
                {t.hero.primaryCTA}
                <Arrow className="w-4 h-4" />
              </a>
              <a 
                href="#services" 
                className="flex items-center gap-2 bg-transparent hover:bg-nexora-bg-secondary border border-nexora-border text-nexora-text px-8 py-4 rounded-lg font-medium transition-colors"
              >
                {t.hero.secondaryCTA}
              </a>
            </div>
          </motion.div>

          {/* Visual Presentation */}
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block h-[500px]"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Abstract Software Dashboard Visual */}
              <div className="relative w-full max-w-lg aspect-square">
                
                <motion.div 
                  animate={{ y: [0, -15, 0] }} 
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-10 right-10 glass-card rounded-xl p-4 w-48 z-20"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-nexora-secondary/20 rounded-lg text-nexora-secondary">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <div className="h-2 w-16 bg-nexora-border rounded"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-full bg-nexora-border rounded"></div>
                    <div className="h-2 w-4/5 bg-nexora-border rounded"></div>
                  </div>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 20, 0] }} 
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-20 left-0 glass-card rounded-xl p-5 w-56 z-30"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-2 w-20 bg-nexora-border rounded"></div>
                    <div className="flex gap-1">
                      <span className="w-1.5 h-6 bg-nexora-primary rounded-full"></span>
                      <span className="w-1.5 h-4 bg-nexora-primary/50 rounded-full"></span>
                      <span className="w-1.5 h-8 bg-nexora-secondary rounded-full"></span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-nexora-primary/20 rounded-lg text-nexora-primary">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="h-2 w-12 bg-nexora-text rounded mb-1"></div>
                      <div className="h-1.5 w-8 bg-nexora-text-muted rounded"></div>
                    </div>
                  </div>
                </motion.div>

                <div className="absolute inset-4 glass-card rounded-2xl z-10 p-6 flex flex-col glow-effect">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  </div>
                  <div className="flex-1 border border-nexora-border rounded-lg bg-nexora-bg-secondary/50 p-4 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-nexora-primary to-nexora-secondary"></div>
                    <div className="flex items-center gap-3 mb-6">
                       <Layout className="text-nexora-primary w-6 h-6" />
                       <div className="h-3 w-24 bg-nexora-border rounded"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-20 border border-nexora-border rounded bg-nexora-bg/30"></div>
                      <div className="h-20 border border-nexora-border rounded bg-nexora-bg/30"></div>
                      <div className="col-span-2 h-24 border border-nexora-border rounded bg-nexora-bg/30"></div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
