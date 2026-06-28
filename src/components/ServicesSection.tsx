import { useEffect, useRef } from 'react';
import { Stethoscope, Shield, Heart, Video, Globe, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Stethoscope,
  Shield,
  Heart,
  Video,
  Globe,
};

export default function ServicesSection() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up-visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-primary mb-3 font-semibold">
            {siteContent.services.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4">
            {siteContent.services.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.services.subtext}
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteContent.services.cards.map((card, index) => {
            const Icon = iconMap[card.icon];

            return (
              <div
                key={card.id}
                ref={(el) => (cardsRef.current[index] = el)}
                className="bg-surface rounded-2xl p-8 hover:shadow-lift transition-all duration-300 cursor-pointer group opacity-0 animate-fade-up"
                style={{
                  animationDelay: `${index * 0.08}s`,
                }}
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-8 h-8 text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-text mb-3">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-base text-text-muted leading-relaxed mb-4">
                  {card.description}
                </p>

                {/* Link */}
                <button className="text-primary text-sm font-medium hover:underline transition-all group-hover:translate-x-1 inline-block">
                  {card.link}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-up {
          animation: fadeUp 0.5s ease forwards;
        }

        .animate-fade-up-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
