import { useState } from 'react';
import { Phone, MessageCircle, Calendar, Mail, User, MessageSquare } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function BookingFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission would happen here
    alert('予約リクエストを受け付けました。後ほど確認のご連絡をいたします。');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="booking" className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-primary mb-3 font-semibold">
            {siteContent.bookingForm.overline}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4">
            {siteContent.bookingForm.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.bookingForm.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Options */}
          <div className="space-y-6">
            {/* Phone */}
            <div className="bg-surface rounded-2xl p-6 shadow-soft">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text">お電話</h3>
                </div>
              </div>
              <a
                href={`tel:${siteContent.bookingForm.phone.replace(/-/g, '')}`}
                className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors block mb-2"
              >
                {siteContent.bookingForm.phone}
              </a>
              <p className="text-sm text-text-muted">
                {siteContent.bookingForm.phoneHours}
              </p>
            </div>

            {/* WhatsApp */}
            <div className="bg-surface rounded-2xl p-6 shadow-soft">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text">WhatsApp</h3>
                </div>
              </div>
              <a
                href={`https://wa.me/${siteContent.bookingForm.whatsapp.replace(/[^\d]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary hover:bg-secondary text-white px-6 py-3 rounded-full font-semibold transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5" />
                メッセージを送る
              </a>
            </div>

            {/* Notice */}
            <div className="bg-primary/5 rounded-2xl p-6 border border-primary/20">
              <p className="text-sm text-text-muted leading-relaxed">
                {siteContent.bookingForm.form.privacyNote}
              </p>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-surface rounded-2xl p-8 md:p-10 shadow-soft space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="flex items-center gap-2 text-sm font-medium text-text mb-2">
                  <User className="w-4 h-4 text-primary" />
                  お名前 <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={siteContent.bookingForm.form.namePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-text mb-2">
                  <Mail className="w-4 h-4 text-primary" />
                  メールアドレス <span className="text-accent">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={siteContent.bookingForm.form.emailPlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium text-text mb-2">
                  <Phone className="w-4 h-4 text-primary" />
                  電話番号 <span className="text-accent">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={siteContent.bookingForm.form.phonePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>

              {/* Date */}
              <div>
                <label htmlFor="date" className="flex items-center gap-2 text-sm font-medium text-text mb-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  希望日時 <span className="text-accent">*</span>
                </label>
                <input
                  type="datetime-local"
                  id="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="flex items-center gap-2 text-sm font-medium text-text mb-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  ご相談内容・症状（任意）
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={siteContent.bookingForm.form.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02]"
              >
                {siteContent.bookingForm.form.submitButton}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
