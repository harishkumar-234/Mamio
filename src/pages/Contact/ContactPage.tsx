import React, { useRef, useState } from 'react';
import { CheckCircle2, ChevronRight, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CONTACT_PLACEHOLDERS, MAMIO_FAQS } from '../../data/content/siteContent';
import { MAMIO_CHARACTERS } from '../../data/characters/characters';
import { WoodSignHeading } from '../../components/common/WoodSignHeading';
import { MeadowDivider, StorybookSkyBackdrop } from '../../components/common/StorybookDecor';
import { useStoryScrollEffects } from '../../hooks/useStoryScrollEffects';
import { usePageMeta } from '../../hooks/usePageMeta';

export const ContactPage: React.FC = () => {
  usePageMeta(
    'Get in Touch — Contact MAMIO',
    'Reach out to the MAMIO team with parent questions, wholesale inquiries, or feedback.'
  );
  const pageRef = useRef<HTMLDivElement | null>(null);
  useStoryScrollEffects(pageRef);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Parent / Product Question');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div ref={pageRef} className="min-h-screen relative overflow-hidden surface-storybook-sky pt-28">
      <StorybookSkyBackdrop showRainbow />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 pb-16">
        <WoodSignHeading
          title="Get in Touch"
          subtitle="We’d love to hear from you!"
          showHearts
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 items-start">
          {/* Contact Details + Six Friends */}
          <div data-scroll-split-left className="lg:col-span-5 space-y-6">
            <div className="story-card rounded-3xl p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFE4EC] text-[#F20A75]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-[#14335B]">Our Address</p>
                  <p className="text-sm font-semibold text-[#36547A]">{CONTACT_PLACEHOLDERS.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCF6FF] text-[#087DEB]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-[#14335B]">Phone</p>
                  <p className="text-sm font-semibold text-[#36547A]">{CONTACT_PLACEHOLDERS.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4CC] text-[#D97706]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-[#14335B]">Email</p>
                  <p className="text-sm font-semibold text-[#36547A]">{CONTACT_PLACEHOLDERS.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E5FCE3] text-[#1FA11A]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-[#14335B]">Support Hours</p>
                  <p className="text-sm font-semibold text-[#36547A]">{CONTACT_PLACEHOLDERS.hours}</p>
                </div>
              </div>
            </div>

            <div className="story-card rounded-3xl p-6 space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#14335B]">Quick FAQs</h2>
              {MAMIO_FAQS.slice(0, 3).map((faq) => (
                <div key={faq.question} className="border-t border-[#E6F4FF] pt-3">
                  <p className="text-xs font-extrabold text-[#087DEB]">{faq.question}</p>
                  <p className="mt-1 text-xs font-semibold text-[#36547A]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Friendly Inquiry Form Card */}
          <div data-scroll-split-right className="lg:col-span-7 story-card rounded-[2.25rem] p-8 sm:p-10 space-y-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#14335B]">
                Send Us a Message (Demo)
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#36547A]">
                Frontend contact demonstration — ready for future backend email integration.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-3xl bg-[#F3FFF4] border-2 border-[#C2F5BD] p-8 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#1FA11A]" />
                <h3 className="font-display text-3xl font-bold text-[#14335B]">
                  Message Sent (Demo)!
                </h3>
                <p className="text-sm font-semibold text-[#36547A]">
                  Thank you for writing to Mamio Town!
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-story-blue"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-extrabold uppercase text-[#0A4DA2] mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-2xl border-2 border-[#C6F0FF] bg-[#F5FCFF] px-4 py-3 text-sm font-semibold text-[#14335B] focus:border-[#087DEB] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-extrabold uppercase text-[#0A4DA2] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="parent@example.com"
                      className="w-full rounded-2xl border-2 border-[#C6F0FF] bg-[#F5FCFF] px-4 py-3 text-sm font-semibold text-[#14335B] focus:border-[#087DEB] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-topic" className="block text-xs font-extrabold uppercase text-[#0A4DA2] mb-1.5">
                    Topic
                  </label>
                  <select
                    id="c-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-2xl border-2 border-[#C6F0FF] bg-[#F5FCFF] px-4 py-3 text-sm font-semibold text-[#14335B] focus:border-[#087DEB] focus:outline-none"
                  >
                    <option>Parent / Product Question</option>
                    <option>Ingredient Information</option>
                    <option>Retail & Wholesale Partnership</option>
                    <option>Feedback on Mamio Town</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-extrabold uppercase text-[#0A4DA2] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="w-full rounded-2xl border-2 border-[#C6F0FF] bg-[#F5FCFF] px-4 py-3 text-sm font-semibold text-[#14335B] focus:border-[#087DEB] focus:outline-none"
                  />
                </div>

                <button type="submit" className="btn-story-red">
                  <Send className="h-4 w-4" />
                  Send Message
                  <ChevronRight className="h-4 w-4" />
                </button>
              </form>
            )}

            <div className="flex justify-center gap-2 pt-3 border-t border-[#E6F4FF]">
              {MAMIO_CHARACTERS.map((c) => (
                <img key={c.id} src={c.image} alt={c.name} className="h-12 w-auto object-contain" />
              ))}
            </div>
          </div>
        </div>
      </div>

      <MeadowDivider />
    </div>
  );
};
