import { useState } from 'react';
import {
  Phone,
  Instagram,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { BRAND, buildGeneralWhatsAppUrl } from '../data/bakeryData';
import { HeartDivider } from './BakeryDecor';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedMessage) {
      setError('Please fill in your name, phone number, and message.');
      return;
    }

    setError(null);
    const formatted = [
      `Hello ${BRAND.name}! 🍪`,
      `My Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      ``,
      `Message: ${trimmedMessage}`,
    ].join('\n');

    const url = buildGeneralWhatsAppUrl(formatted);
    setSubmittedUrl(url);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="bg-[#23140D] py-16 sm:py-24 border-t border-[#DAA544]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[#F2B93B] tracking-wide mb-2">
            Say Hello
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#FBF3E4] leading-tight">
            Contact Us
          </h2>
          <HeartDivider className="mt-3 mb-4" />
          <p className="text-base text-[#D8C3A5] leading-relaxed">
            Have a custom celebration order, gift box request, or question about today&apos;s bakes? Reach out anytime.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#DAA544]/28 bg-[#2B1810] p-6 sm:p-7 space-y-6 bakery-card-shadow">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1A0F0A] border border-[#DAA544]/35 text-[#F2B93B]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#D8C3A5]">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${BRAND.phoneDisplay}`}
                    className="mt-0.5 block text-lg font-bold text-[#FBF3E4] hover:text-[#F2B93B] transition-colors tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1A0F0A] border border-[#DAA544]/35 text-[#F2B93B]">
                  <Instagram className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#D8C3A5]">Instagram</p>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-lg font-bold text-[#FBF3E4] hover:text-[#F2B93B] transition-colors"
                  >
                    {BRAND.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1A0F0A] border border-[#DAA544]/35 text-[#F2B93B]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#D8C3A5]">
                    Business Hours
                  </p>
                  <p className="mt-0.5 text-sm text-[#ECDCC2] leading-relaxed">
                    {BRAND.hoursNote}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DAA544]/20 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#F2B93B] px-4 text-sm font-semibold text-[#1A0F0A] hover:bg-[#F9D876] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#DAA544]/45 bg-[#1A0F0A]/70 px-4 text-sm font-semibold text-[#FBF3E4] hover:border-[#F2B93B] hover:text-[#F2B93B] transition-colors whitespace-nowrap"
                >
                  <Instagram className="h-4 w-4 shrink-0" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#DAA544]/28 bg-[#2B1810] p-6 sm:p-8 space-y-5 bakery-card-shadow"
            >
              <h3 className="font-display text-3xl font-bold text-[#FBF3E4]">
                Send Us a Message
              </h3>

              {submittedUrl && (
                <div className="rounded-xl border border-[#F2B93B]/50 bg-[#1A0F0A]/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 text-sm text-[#ECDCC2]">
                    <CheckCircle2 className="h-5 w-5 text-[#F2B93B] shrink-0 mt-0.5" />
                    <span>
                      Your message is ready to send! Tap below to open it directly in WhatsApp.
                    </span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#F2B93B] px-3.5 text-xs font-semibold text-[#1A0F0A] hover:bg-[#F9D876] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}

              {error && (
                <p role="alert" className="text-sm text-[#F9D876]">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#ECDCC2] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-11 rounded-xl border border-[#DAA544]/30 bg-[#1A0F0A]/80 px-4 text-sm text-[#FBF3E4] placeholder:text-[#B89F80]/70 focus:border-[#F2B93B] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-[#ECDCC2] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone number"
                    className="w-full h-11 rounded-xl border border-[#DAA544]/30 bg-[#1A0F0A]/80 px-4 text-sm text-[#FBF3E4] placeholder:text-[#B89F80]/70 focus:border-[#F2B93B] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#ECDCC2] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what cookies, brownies, cupcakes, or custom box you'd love to order..."
                  className="w-full rounded-xl border border-[#DAA544]/30 bg-[#1A0F0A]/80 p-4 text-sm text-[#FBF3E4] placeholder:text-[#B89F80]/70 focus:border-[#F2B93B] focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#F2B93B] px-7 text-sm sm:text-base font-semibold text-[#1A0F0A] hover:bg-[#F9D876] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
              >
                <Send className="h-4 w-4 shrink-0" />
                <span>Send Message via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
