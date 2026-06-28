import { useEffect, useRef } from 'react';
import { Calendar } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrollY = window.scrollY;
        imageRef.current.style.transform = `translateY(${scrollY * -0.15}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBooking = () => {
    const element = document.querySelector('#booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAccess = () => {
    const element = document.querySelector('#access');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-b from-background to-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-32 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content (60%) */}
          <div className="lg:col-span-3 space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-text">
              <span
                className="block opacity-0 animate-fade-up"
                style={{ animationDelay: '0s', animationFillMode: 'forwards' }}
              >
                {siteContent.hero.headline.line1}
              </span>
              <span
                className="block text-primary opacity-0 animate-fade-up"
                style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}
              >
                {siteContent.hero.headline.line2}
              </span>
              <span
                className="block opacity-0 animate-fade-up"
                style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
              >
                {siteContent.hero.headline.line3}
              </span>
            </h1>

            <p
              className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed whitespace-pre-line opacity-0 animate-fade-up"
              style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}
            >
              {siteContent.hero.subtext}
            </p>

            <div
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 opacity-0 animate-fade-up"
              style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
            >
              <button
                onClick={scrollToBooking}
                className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
              >
                <Calendar className="w-5 h-5" />
                {siteContent.hero.ctaPrimary}
              </button>

              <button
                onClick={scrollToAccess}
                className="text-primary text-base font-medium hover:underline transition-all"
              >
                {siteContent.hero.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Right Column - Image (40%) */}
          <div
            className="lg:col-span-2 opacity-0 animate-fade-in-right"
            style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
          >
            <div className="relative" ref={imageRef}>
              <div className="rounded-3xl overflow-hidden shadow-soft">
                <img
                  src={siteContent.hero.image}
                  alt={siteContent.hero.imageAlt}
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Badge Overlay */}
              <div className="absolute top-4 left-4 bg-white text-text px-4 py-2 rounded-full shadow-lg text-sm font-semibold">
                {siteContent.hero.badge}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
