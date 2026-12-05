import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  ChevronDown,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { FAQS } from '../data/resortData';
import { RevealOnScroll } from '../components/RevealOnScroll';

export const ContactPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('Family Getaway');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#1B2A38] pt-28 pb-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-14">
        <RevealOnScroll>
        <div className="max-w-2xl space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] text-[#F59E0B] font-semibold">
            24/7 On-Property Concierge
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Contact &amp; Pre-Arrival Desk
          </h1>
          <p className="text-sm sm:text-base text-white/70 leading-relaxed">
            Planning a family reunion, intimate honeymoon, or workcation in Munnar? Speak directly
            with our estate hosts.
          </p>
        </div>
        </RevealOnScroll>

        <RevealOnScroll delayMs={100}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Channels + Inquiry Form */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://wa.me/914865231840"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface rounded-2xl p-5 border border-white/12 hover:border-[#F59E0B] transition-colors flex items-center gap-4"
              >
                <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">WhatsApp Concierge</p>
                  <p className="text-xs text-white/65">Instant route &amp; stay help</p>
                </div>
              </a>

              <a
                href="tel:+914865231840"
                className="glass-surface rounded-2xl p-5 border border-white/12 hover:border-[#F59E0B] transition-colors flex items-center gap-4"
              >
                <div className="p-3 rounded-xl bg-[#F59E0B]/15 text-[#F59E0B]">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="tabular-nums">
                  <p className="text-sm font-bold text-white">+91 4865 231 840</p>
                  <p className="text-xs text-white/65">24/7 Front Desk</p>
                </div>
              </a>
            </div>

            {/* Group / Honeymoon Inquiry Form */}
            <div className="glass-surface rounded-3xl p-6 sm:p-8 border border-white/12 space-y-5">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-[#F59E0B]" />
                <h2 className="text-xl font-bold text-white">
                  Group Retreats &amp; Honeymoon Inquiry
                </h2>
              </div>

              {submitted ? (
                <div className="rounded-2xl bg-[#141E28] border border-[#F59E0B]/40 p-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#F59E0B] mx-auto" />
                  <p className="text-base font-bold text-white">Inquiry Received</p>
                  <p className="text-xs text-white/75">
                    Thank you, {name}. Our Munnar concierge will call you on {phone} within 30
                    minutes with tailored cottage availability.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="text-xs text-[#F59E0B] font-semibold hover:underline cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl bg-[#141E28] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#F59E0B]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="+91 Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl bg-[#141E28] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#F59E0B]"
                    />
                  </div>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full rounded-xl bg-[#141E28] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F59E0B]"
                  >
                    <option value="Family Getaway">Family Getaway (2–10 Guests)</option>
                    <option value="Honeymoon / Anniversary">Honeymoon / Anniversary</option>
                    <option value="Workcation / Offsite">Workcation / Leadership Offsite</option>
                    <option value="Airport Pickup & Custom">Airport Pickup &amp; Custom Itinerary</option>
                  </select>
                  <textarea
                    rows={4}
                    required
                    placeholder="Share preferred dates, number of cottages, or special requests..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl bg-[#141E28] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#F59E0B]"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#1B2A38] py-3.5 text-sm font-bold hover:bg-[#F59E0B] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Concierge Request
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl font-bold text-white mb-2">
              Frequently Asked Questions
            </h2>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="glass-surface rounded-2xl border border-white/12 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-white">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F59E0B] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-white/75 leading-relaxed border-t border-white/10 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        </RevealOnScroll>
      </div>
    </div>
  );
};
