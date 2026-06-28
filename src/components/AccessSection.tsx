import { MapPin, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function AccessSection() {
  return (
    <section id="access" className="py-20 md:py-28 bg-surface">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-primary mb-3 font-semibold">
            {siteContent.access.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4">
            {siteContent.access.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.access.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-soft h-96 lg:h-auto">
            <iframe
              src={siteContent.access.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="クリニックの場所"
            ></iframe>
          </div>

          {/* Details */}
          <div className="space-y-8">
            {/* Address */}
            <div className="bg-background rounded-2xl p-8 shadow-soft">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text mb-3">
                    所在地
                  </h3>
                  <p className="text-sm text-text-muted mb-2">
                    {siteContent.access.address.postal}
                  </p>
                  <p className="text-base text-text whitespace-pre-line leading-relaxed mb-3">
                    {siteContent.access.address.text}
                  </p>
                  <p className="text-base text-primary font-medium">
                    {siteContent.access.address.station}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-background rounded-2xl p-8 shadow-soft">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-text mb-4">
                    {siteContent.access.hours.title}
                  </h3>
                  <div className="space-y-3">
                    {siteContent.access.hours.schedule.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-start border-b border-border pb-3 last:border-0 last:pb-0"
                      >
                        <span className="text-sm font-medium text-text min-w-24">
                          {item.day}
                        </span>
                        <div className="text-right">
                          <div className="text-sm text-text-muted">
                            {item.morning}
                          </div>
                          {item.afternoon && (
                            <div className="text-sm text-text-muted">
                              {item.afternoon}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-text-muted mt-4 italic">
                    {siteContent.access.hours.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
