import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../config/site';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-nexora-bg border-t border-nexora-border pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1 space-y-6">
            <a href="#" className="flex items-center gap-3">
              <img src="/logo.png" alt="Nexora Logo" className="h-14 w-auto" />
            </a>
            <p className="text-sm text-nexora-text-muted leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6">{t.footer.quickLinks}</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-sm text-nexora-text-muted hover:text-nexora-primary transition-colors">{t.nav.about}</a></li>
              <li><a href="#process" className="text-sm text-nexora-text-muted hover:text-nexora-primary transition-colors">{t.nav.process}</a></li>
              <li><a href="#solutions" className="text-sm text-nexora-text-muted hover:text-nexora-primary transition-colors">{t.nav.solutions}</a></li>
              <li><a href="#contact" className="text-sm text-nexora-text-muted hover:text-nexora-primary transition-colors">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-6">{t.footer.services}</h4>
            <ul className="space-y-4">
              {t.services.list.slice(0, 4).map(service => (
                <li key={service.id}>
                  <a href="#services" className="text-sm text-nexora-text-muted hover:text-nexora-primary transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-6">{t.footer.contact}</h4>
            <ul className="space-y-4 text-sm text-nexora-text-muted">
              <li>{siteConfig.email}</li>
              <li>{siteConfig.phone}</li>
              <li>{siteConfig.location}</li>
              <li><a href={siteConfig.linkedin} className="hover:text-nexora-primary transition-colors">LinkedIn</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-nexora-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-nexora-text-muted">
            &copy; {currentYear} Nexora Software Solutions. {t.footer.rights}
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-nexora-text-muted hover:text-nexora-primary transition-colors">{t.footer.privacy}</a>
            <a href="#" className="text-sm text-nexora-text-muted hover:text-nexora-primary transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
