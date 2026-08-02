import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Mail, MapPin, Phone, Linkedin, Send, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function Contact() {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
        (e.target as HTMLFormElement).reset();
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-nexora-bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            {t.contact.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-nexora-text-muted"
          >
            {t.contact.subtitle}
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-8">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-nexora-primary/10 rounded-xl text-nexora-primary">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-nexora-text-muted mb-1">Email</h4>
                <a href={`mailto:${siteConfig.email}`} className="font-medium hover:text-nexora-primary transition-colors break-all">
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-nexora-primary/10 rounded-xl text-nexora-primary">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-nexora-text-muted mb-1">Phone / WhatsApp</h4>
                <a href="https://wa.me/201205693178" target="_blank" rel="noopener noreferrer" className="font-medium hover:text-nexora-primary transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-nexora-primary/10 rounded-xl text-nexora-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-nexora-text-muted mb-1">Location</h4>
                <p className="font-medium">{siteConfig.location}</p>
                <p className="text-xs text-nexora-text-muted mt-1">{siteConfig.serviceArea}</p>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-nexora-primary/10 rounded-xl text-nexora-primary">
                <Linkedin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-nexora-text-muted mb-1">LinkedIn</h4>
                <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-nexora-primary transition-colors break-all">
                  {siteConfig.linkedin}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass-card rounded-3xl p-8 md:p-10"
          >
            {isSuccess ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent</h3>
                <p className="text-nexora-text-muted">{t.contact.form.success}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-nexora-text-muted" htmlFor="name">{t.contact.form.name}</label>
                    <input 
                      required
                      type="text" 
                      id="name"
                      className="w-full bg-nexora-bg border border-nexora-border rounded-lg px-4 py-3 text-nexora-text focus:outline-none focus:border-nexora-primary focus:ring-1 focus:ring-nexora-primary transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-nexora-text-muted" htmlFor="company">{t.contact.form.company}</label>
                    <input 
                      type="text" 
                      id="company"
                      className="w-full bg-nexora-bg border border-nexora-border rounded-lg px-4 py-3 text-nexora-text focus:outline-none focus:border-nexora-primary focus:ring-1 focus:ring-nexora-primary transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-nexora-text-muted" htmlFor="email">{t.contact.form.email}</label>
                    <input 
                      required
                      type="email" 
                      id="email"
                      className="w-full bg-nexora-bg border border-nexora-border rounded-lg px-4 py-3 text-nexora-text focus:outline-none focus:border-nexora-primary focus:ring-1 focus:ring-nexora-primary transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-nexora-text-muted" htmlFor="phone">{t.contact.form.phone}</label>
                    <input 
                      required
                      type="tel" 
                      id="phone"
                      className="w-full bg-nexora-bg border border-nexora-border rounded-lg px-4 py-3 text-nexora-text focus:outline-none focus:border-nexora-primary focus:ring-1 focus:ring-nexora-primary transition-all"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-nexora-text-muted" htmlFor="service">{t.contact.form.service}</label>
                    <select 
                      required
                      id="service"
                      className="w-full bg-nexora-bg border border-nexora-border rounded-lg px-4 py-3 text-nexora-text focus:outline-none focus:border-nexora-primary focus:ring-1 focus:ring-nexora-primary transition-all appearance-none"
                    >
                      <option value="" disabled selected>{t.contact.form.selectService}</option>
                      {t.services.list.map(s => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-nexora-text-muted" htmlFor="budget">{t.contact.form.budget}</label>
                    <select 
                      id="budget"
                      className="w-full bg-nexora-bg border border-nexora-border rounded-lg px-4 py-3 text-nexora-text focus:outline-none focus:border-nexora-primary focus:ring-1 focus:ring-nexora-primary transition-all appearance-none"
                    >
                      <option value="" disabled selected>{t.contact.form.selectBudget}</option>
                      <option value="under-10k">Under $10,000</option>
                      <option value="10k-50k">$10,000 - $50,000</option>
                      <option value="50k-100k">$50,000 - $100,000</option>
                      <option value="100k+">$100,000+</option>
                      <option value="not-sure">Not sure yet</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-nexora-text-muted" htmlFor="description">{t.contact.form.description}</label>
                  <textarea 
                    required
                    id="description"
                    rows={4}
                    className="w-full bg-nexora-bg border border-nexora-border rounded-lg px-4 py-3 text-nexora-text focus:outline-none focus:border-nexora-primary focus:ring-1 focus:ring-nexora-primary transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-nexora-primary hover:bg-nexora-secondary text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <>
                      {t.contact.form.submit}
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p className="text-xs text-center text-nexora-text-muted">
                  This form is currently in demonstration mode. Connect an API endpoint to process submissions.
                </p>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
