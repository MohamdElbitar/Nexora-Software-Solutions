import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { 
  MonitorSmartphone, 
  AppWindow, 
  Building2, 
  Cloud, 
  Webhook, 
  Zap, 
  Wrench, 
  Headset 
} from 'lucide-react';

export default function Services() {
  const { t } = useLanguage();

  const iconMap: Record<string, any> = {
    'custom-software': MonitorSmartphone,
    'web-apps': AppWindow,
    'bms': Building2,
    'saas': Cloud,
    'api': Webhook,
    'automation': Zap,
    'modernization': Wrench,
    'consultation': Headset,
  };

  return (
    <section id="services" className="py-24 bg-nexora-bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-wider text-nexora-primary uppercase mb-3"
          >
            {t.services.title}
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold"
          >
            {t.services.subtitle}
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.services.list.map((service, index) => {
            const Icon = iconMap[service.id];
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-nexora-card border border-nexora-border hover:border-nexora-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(14,165,233,0.3)] relative overflow-hidden"
              >
                {/* Hover Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-nexora-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-xl bg-nexora-bg border border-nexora-border flex items-center justify-center text-nexora-primary mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                  
                  <p className="text-sm text-nexora-text-muted leading-relaxed flex-1">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
