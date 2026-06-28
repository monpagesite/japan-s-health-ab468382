import { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 md:py-28 bg-background" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 opacity-0 animate-fade-up" style={{ animationDelay: '0s' }}>
          <p className="text-sm uppercase tracking-wider text-primary mb-3 font-semibold">
            {siteContent.about.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4">
            {siteContent.about.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.about.subtext}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Philosophy */}
          <div className="opacity-0 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="bg-surface rounded-2xl p-8 md:p-10 h-full shadow-soft">
              <h3 className="text-2xl md:text-3xl font-semibold text-text mb-4">
                {siteContent.about.content.philosophy.title}
              </h3>
              <p className="text-base text-text-muted leading-relaxed">
                {siteContent.about.content.philosophy.text}
              </p>
            </div>
          </div>

          {/* Credentials */}
          <div className="opacity-0 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-surface rounded-2xl p-8 md:p-10 h-full shadow-soft">
              <h3 className="text-2xl md:text-3xl font-semibold text-text mb-4">
                {siteContent.about.content.credentials.title}
              </h3>
              <p className="text-base text-text-muted leading-relaxed">
                {siteContent.about.content.credentials.text}
              </p>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {siteContent.about.images.map((image, index) => (
            <div
              key={index}
              className="opacity-0 animate-fade-up"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              <div className="rounded-2xl overflow-hidden shadow-soft hover:shadow-lift transition-all duration-300 group">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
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
          animation: fadeUp 0.6s ease forwards;
        }

        .animate-visible .animate-fade-up {
          animation: fadeUp 0.6s ease forwards;
        }
      `}</style>
    </section>
  );
}
