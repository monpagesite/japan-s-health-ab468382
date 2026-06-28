import { useEffect, useRef } from 'react';
import { CalendarCheck, ClipboardList, Receipt, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  CalendarCheck,
  ClipboardList,
  Receipt,
};

export default function BookingFlowSection() {
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-in-visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    stepsRef.current.forEach((step) => {
      if (step) observer.observe(step);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="booking-flow" className="py-20 md:py-28 bg-surface">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-primary mb-3 font-semibold">
            {siteContent.bookingFlow.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4">
            {siteContent.bookingFlow.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.bookingFlow.subtext}
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connection Lines (Desktop Only) */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-border" style={{ left: '16.666%', right: '16.666%' }}>
            <div className="absolute left-1/2 top-0 w-full h-full bg-primary/30 transform -translate-x-1/2"></div>
          </div>

          {siteContent.bookingFlow.steps.map((step, index) => {
            const Icon = iconMap[step.icon];

            return (
              <div
                key={step.number}
                ref={(el) => (stepsRef.current[index] = el)}
                className="relative opacity-0 animate-slide-in"
                style={{
                  animationDelay: `${index * 0.15}s`,
                }}
              >
                {/* Card */}
                <div className="bg-background rounded-2xl p-8 shadow-soft hover:shadow-lift transition-all duration-300 h-full">
                  {/* Number Badge */}
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white text-xl font-bold mb-6">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-semibold text-text mb-4">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base text-text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow (Mobile Only) */}
                {index < siteContent.bookingFlow.steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-4">
                    <div className="w-0.5 h-8 bg-primary/30"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slide-in {
          animation: slideIn 0.6s ease forwards;
        }

        .animate-slide-in-visible {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>
    </section>
  );
}
