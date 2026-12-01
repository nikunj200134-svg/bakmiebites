'use client';

import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  MessageSquareHeart,
  Star,
  CheckCircle2,
  Mail,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { CONTACT_EMAIL, DISPLAY_PHONE, WHATSAPP_NUMBER } from '@/config/site';
import { isMobileDevice } from '@/lib/contact';

interface BusinessState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
}

interface FeedbackState {
  name: string;
  email: string;
  flavour: string;
  rating: number;
  message: string;
}

const INITIAL_BUSINESS: BusinessState = {
  name: '',
  businessName: '',
  email: '',
  phone: '',
  enquiryType: 'Retail & Café Stockist',
  message: '',
};

const INITIAL_FEEDBACK: FeedbackState = {
  name: '',
  email: '',
  flavour: 'Peri Peri Crunch',
  rating: 5,
  message: '',
};

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '';

function buildEmailHref(subject: string, body: string, isMobile: boolean): string {
  const su = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  if (isMobile) {
    return `mailto:${CONTACT_EMAIL}?subject=${su}&body=${encodedBody}`;
  }
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${su}&body=${encodedBody}`;
}

export function ContactForms() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(isMobileDevice());
  }, []);

  const [business, setBusiness] = useState<BusinessState>(INITIAL_BUSINESS);
  const [businessSubmitted, setBusinessSubmitted] = useState(false);
  const [businessAutoSent, setBusinessAutoSent] = useState(false);
  const [businessLoading, setBusinessLoading] = useState(false);

  const [feedback, setFeedback] = useState<FeedbackState>(INITIAL_FEEDBACK);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackAutoSent, setFeedbackAutoSent] = useState(false);
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  const businessSubject = `Business Enquiry (${business.enquiryType}) — ${business.businessName || business.name}`;
  const businessBody = `Name: ${business.name}\nBusiness/Store: ${business.businessName || 'N/A'}\nEmail: ${business.email}\nPhone/WhatsApp: ${business.phone || 'N/A'}\nEnquiry Type: ${business.enquiryType}\n\nMessage:\n${business.message}`;
  const businessEmailHref = buildEmailHref(businessSubject, businessBody, isMobile);
  const businessWhatsAppHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi BakmieBites Team,\n*Business Enquiry (${business.enquiryType})*\n${businessBody}`
  )}`;

  const feedbackSubject = `Customer Feedback (${feedback.rating}/5 Stars) — ${feedback.flavour}`;
  const feedbackBody = `Name: ${feedback.name}\nEmail: ${feedback.email}\nFlavour Tried: ${feedback.flavour}\nRating: ${feedback.rating} / 5\n\nFeedback:\n${feedback.message}`;
  const feedbackEmailHref = buildEmailHref(feedbackSubject, feedbackBody, isMobile);
  const feedbackWhatsAppHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi BakmieBites Team,\n*Customer Feedback (${feedback.rating}/5)*\n${feedbackBody}`
  )}`;

  const submitViaWeb3Forms = async (payload: Record<string, string>) => {
    if (!WEB3FORMS_KEY) return false;
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...payload }),
      });
      return res.ok;
    } catch {
      return false;
    }
  };

  const handleBusinessSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusinessLoading(true);
    const sent = await submitViaWeb3Forms({
      subject: businessSubject,
      from_name: business.name,
      email: business.email,
      message: businessBody,
    });
    setBusinessAutoSent(sent);
    setBusinessLoading(false);
    setBusinessSubmitted(true);
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackLoading(true);
    const sent = await submitViaWeb3Forms({
      subject: feedbackSubject,
      from_name: feedback.name,
      email: feedback.email,
      message: feedbackBody,
    });
    setFeedbackAutoSent(sent);
    setFeedbackLoading(false);
    setFeedbackSubmitted(true);
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl border-2 border-[var(--ink)] bg-[var(--white)] font-body text-sm md:text-base text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--yellow)] placeholder:text-[var(--ink)]/45';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* 1. Business Enquiry Form */}
      <div className="rounded-[28px] border-3 border-[var(--ink)] bg-[var(--white)] p-6 md:p-8 shadow-[4px_4px_0px_var(--ink)] flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-[var(--yellow)] border-2 border-[var(--ink)] flex items-center justify-center flex-shrink-0">
              <Briefcase className="w-6 h-6 text-[var(--ink)]" strokeWidth={2.4} />
            </div>
            <div>
              <span className="font-display text-xs uppercase tracking-widest text-[var(--ink)]/65 block">
                STOCKISTS · EVENTS · PARTNERSHIPS
              </span>
              <h2 className="font-display text-2xl text-[var(--ink)] uppercase m-0 leading-none">
                BUSINESS ENQUIRY FORM
              </h2>
            </div>
          </div>

          {businessSubmitted ? (
            <div className="rounded-2xl border-2 border-[var(--ink)] bg-[var(--yellow)]/25 p-6 space-y-4">
              <div className="flex items-center gap-2 text-[var(--ink)]">
                <CheckCircle2 className="w-6 h-6 text-[var(--green)]" strokeWidth={2.5} />
                <h3 className="font-display text-xl uppercase m-0">
                  {businessAutoSent ? 'ENQUIRY SENT TO BAKMIEBITES!' : 'ENQUIRY READY TO SEND!'}
                </h3>
              </div>
              <p className="font-body text-sm md:text-base text-[var(--ink)]/85">
                {businessAutoSent
                  ? `Thank you, ${business.name}. Your enquiry has been delivered to ${CONTACT_EMAIL}. You can also message us directly on WhatsApp below.`
                  : `Thank you, ${business.name}. Send your filled enquiry directly to ${CONTACT_EMAIL} or our WhatsApp (${DISPLAY_PHONE}) in one click below:`}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={businessEmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--ink)] text-white font-display text-xs uppercase hover:bg-[var(--orange-red)] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send to {CONTACT_EMAIL}</span>
                </a>
                <a
                  href={businessWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00C853] text-white font-display text-xs uppercase hover:bg-[#00B248] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setBusiness(INITIAL_BUSINESS);
                    setBusinessSubmitted(false);
                    setBusinessAutoSent(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border-2 border-[var(--ink)] bg-white text-[var(--ink)] font-display text-xs uppercase hover:bg-[var(--yellow)] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>New Enquiry</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBusinessSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="biz-name"
                    className="block font-display text-xs uppercase mb-1 text-[var(--ink)]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="biz-name"
                    type="text"
                    required
                    value={business.name}
                    onChange={(e) => setBusiness({ ...business, name: e.target.value })}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="biz-company"
                    className="block font-display text-xs uppercase mb-1 text-[var(--ink)]"
                  >
                    Store / Company Name
                  </label>
                  <input
                    id="biz-company"
                    type="text"
                    value={business.businessName}
                    onChange={(e) => setBusiness({ ...business, businessName: e.target.value })}
                    placeholder="Enter store or company name"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="biz-email"
                    className="block font-display text-xs uppercase mb-1 text-[var(--ink)]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="biz-email"
                    type="email"
                    required
                    value={business.email}
                    onChange={(e) => setBusiness({ ...business, email: e.target.value })}
                    placeholder="Enter your email"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="biz-phone"
                    className="block font-display text-xs uppercase mb-1 text-[var(--ink)]"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="biz-phone"
                    type="tel"
                    value={business.phone}
                    onChange={(e) => setBusiness({ ...business, phone: e.target.value })}
                    placeholder="Enter phone number"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="biz-type"
                  className="block font-display text-xs uppercase mb-1 text-[var(--ink)]"
                >
                  Enquiry Type *
                </label>
                <select
                  id="biz-type"
                  value={business.enquiryType}
                  onChange={(e) => setBusiness({ ...business, enquiryType: e.target.value })}
                  className={inputClass}
                >
                  <option value="Retail & Café Stockist">Retail &amp; Café Stockist</option>
                  <option value="Bulk Orders & Events">Bulk Orders &amp; Events</option>
                  <option value="Corporate Gifting">Corporate Gifting</option>
                  <option value="Media & Brand Collaboration">
                    Media &amp; Brand Collaboration
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="biz-msg"
                  className="block font-display text-xs uppercase mb-1 text-[var(--ink)]"
                >
                  How Can We Help? *
                </label>
                <textarea
                  id="biz-msg"
                  rows={4}
                  required
                  value={business.message}
                  onChange={(e) => setBusiness({ ...business, message: e.target.value })}
                  placeholder="Share estimated volume, store location, or event details..."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={businessLoading}
                className="w-full py-3.5 rounded-full border-3 border-[var(--ink)] bg-[var(--yellow)] hover:bg-[var(--orange-red)] hover:text-white text-[var(--ink)] font-display text-base md:text-lg uppercase tracking-wide transition-all shadow-xs cursor-pointer disabled:opacity-60"
              >
                {businessLoading ? 'SUBMITTING...' : 'SUBMIT BUSINESS ENQUIRY'}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 2. Customer Feedback Form */}
      <div className="rounded-[28px] border-3 border-[var(--ink)] bg-[var(--white)] p-6 md:p-8 shadow-[4px_4px_0px_var(--ink)] flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-[var(--teal)] border-2 border-[var(--ink)] flex items-center justify-center flex-shrink-0">
              <MessageSquareHeart className="w-6 h-6 text-[var(--ink)]" strokeWidth={2.4} />
            </div>
            <div>
              <span className="font-display text-xs uppercase tracking-widest text-[var(--ink)]/65 block">
                WE LOVE HEARING FROM SNACKERS
              </span>
              <h2 className="font-display text-2xl text-[var(--ink)] uppercase m-0 leading-none">
                CUSTOMER FEEDBACK FORM
              </h2>
            </div>
          </div>

          {feedbackSubmitted ? (
            <div className="rounded-2xl border-2 border-[var(--ink)] bg-[var(--teal)]/20 p-6 space-y-4">
              <div className="flex items-center gap-2 text-[var(--ink)]">
                <CheckCircle2 className="w-6 h-6 text-[var(--green)]" strokeWidth={2.5} />
                <h3 className="font-display text-xl uppercase m-0">
                  {feedbackAutoSent ? 'FEEDBACK DELIVERED!' : 'THANK YOU FOR YOUR FEEDBACK!'}
                </h3>
              </div>
              <p className="font-body text-sm md:text-base text-[var(--ink)]/85">
                Thanks, <strong>{feedback.name}</strong>!{' '}
                {feedbackAutoSent
                  ? `Your ${feedback.rating}-star feedback on ${feedback.flavour} has been sent to ${CONTACT_EMAIL}.`
                  : `Send your ${feedback.rating}-star note on ${feedback.flavour} straight to ${CONTACT_EMAIL} or WhatsApp below:`}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={feedbackEmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--ink)] text-white font-display text-xs uppercase hover:bg-[var(--orange-red)] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send to {CONTACT_EMAIL}</span>
                </a>
                <a
                  href={feedbackWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00C853] text-white font-display text-xs uppercase hover:bg-[#00B248] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setFeedback(INITIAL_FEEDBACK);
                    setFeedbackSubmitted(false);
                    setFeedbackAutoSent(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border-2 border-[var(--ink)] bg-white text-[var(--ink)] font-display text-xs uppercase hover:bg-[var(--yellow)] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Write Another Review</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="fb-name"
                    className="block font-display text-xs uppercase mb-1 text-[var(--ink)]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    required
                    value={feedback.name}
                    onChange={(e) => setFeedback({ ...feedback, name: e.target.value })}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="fb-email"
                    className="block font-display text-xs uppercase mb-1 text-[var(--ink)]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="fb-email"
                    type="email"
                    required
                    value={feedback.email}
                    onChange={(e) => setFeedback({ ...feedback, email: e.target.value })}
                    placeholder="Enter your email"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label
                    htmlFor="fb-flavour"
                    className="block font-display text-xs uppercase mb-1 text-[var(--ink)]"
                  >
                    Flavour Tried *
                  </label>
                  <select
                    id="fb-flavour"
                    value={feedback.flavour}
                    onChange={(e) => setFeedback({ ...feedback, flavour: e.target.value })}
                    className={inputClass}
                  >
                    <option value="Peri Peri Crunch">Peri Peri Crunch</option>
                    <option value="Tangy Tomato">Tangy Tomato</option>
                    <option value="Cheese Burst">Cheese Burst</option>
                    <option value="Variety 3-Pack">Variety 3-Pack</option>
                  </select>
                </div>

                <div>
                  <span className="block font-display text-xs uppercase mb-1.5 text-[var(--ink)]">
                    Crunch Rating ({feedback.rating}/5)
                  </span>
                  <div className="flex items-center gap-1.5 py-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star} stars`}
                        onClick={() => setFeedback({ ...feedback, rating: star })}
                        className="p-1 cursor-pointer transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= feedback.rating
                              ? 'fill-[var(--yellow)] text-[var(--ink)]'
                              : 'text-[var(--ink)]/30'
                          }`}
                          strokeWidth={2}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="fb-msg"
                  className="block font-display text-xs uppercase mb-1 text-[var(--ink)]"
                >
                  Your Feedback *
                </label>
                <textarea
                  id="fb-msg"
                  rows={4}
                  required
                  value={feedback.message}
                  onChange={(e) => setFeedback({ ...feedback, message: e.target.value })}
                  placeholder="Tell us what you loved about the crunch, seasoning, or flavour..."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={feedbackLoading}
                className="w-full py-3.5 rounded-full border-3 border-[var(--ink)] bg-[var(--ink)] hover:bg-[var(--orange-red)] text-white font-display text-base md:text-lg uppercase tracking-wide transition-all shadow-xs cursor-pointer disabled:opacity-60"
              >
                {feedbackLoading ? 'SUBMITTING...' : 'SHARE YOUR FEEDBACK'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
