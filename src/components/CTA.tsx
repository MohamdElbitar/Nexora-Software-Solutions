import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export default function CTA() {
  const { t, isRtl } = useLanguage();
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-nexora-card border border-nexora-border"></div>
          
          {/* Gradients */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-nexora-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-nexora-secondary/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

          <div className="relative p-10 md:p-20 text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              {t.cta.title}
            </h2>
            
            <p className="text-xl text-nexora-text-muted mb-10 leading-relaxed max-w-2xl mx-auto">
              {t.cta.text}
            </p>
            
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 bg-white text-nexora-bg px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-xl"
            >
              {t.cta.button}
              <Arrow className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
