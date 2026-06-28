import { Phone, Mail, MapPin, MessageCircle, Instagram, Facebook, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  MessageCircle,
  Instagram,
  Facebook,
};

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-secondary text-white py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-3">{siteContent.footer.clinicName}</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {siteContent.footer.tagline}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {siteContent.footer.social.map((social) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    aria-label={social.platform}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">お問い合わせ</h4>
            <div className="space-y-3">
              <a
                href={`tel:${siteContent.footer.contact.phone.replace(/-/g, '')}`}
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors text-sm"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                {siteContent.footer.contact.phone}
              </a>
              <a
                href={`mailto:${siteContent.footer.contact.email}`}
                className="flex items-center gap-3 text-white/80 hover:text-white transition-colors text-sm"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                {siteContent.footer.contact.email}
              </a>
              <div className="flex items-start gap-3 text-white/80 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{siteContent.footer.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{siteContent.footer.hours.title}</h4>
            <div className="space-y-2 text-sm text-white/80">
              <p>{siteContent.footer.hours.weekday}</p>
              <p>{siteContent.footer.hours.saturday}</p>
              <p className="text-white/60">{siteContent.footer.hours.holiday}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">クイックリンク</h4>
            <nav className="space-y-2">
              {siteContent.footer.links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="block text-sm text-white/80 hover:text-white transition-colors text-left"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10">
          <p className="text-center text-sm text-white/60">
            {siteContent.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
