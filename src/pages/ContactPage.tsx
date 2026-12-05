import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MessageSquare, Send, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { ORGANIZATION } from '../data/siteData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field (must stay empty)
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const COOLDOWN_MS = 30_000;

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [submittedRefId, setSubmittedRefId] = useState('');
  const mountedAtRef = useRef<number>(Date.now());
  const lastSubmittedAtRef = useRef<number>(0);

  const validate = (data: FormState): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const name = data.name.trim();
    const email = data.email.trim();
    const subject = data.subject.trim();
    const message = data.message.trim();

    if (!name) {
      nextErrors.name = 'Please enter your name.';
    } else if (name.length > 120) {
      nextErrors.name = 'Name must be 120 characters or fewer.';
    }

    if (!email) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!subject) {
      nextErrors.subject = 'Please enter a brief subject.';
    } else if (subject.length > 200) {
      nextErrors.subject = 'Subject must be 200 characters or fewer.';
    }

    if (!message) {
      nextErrors.message = 'Please enter your message.';
    } else if (message.length < 10) {
      nextErrors.message = 'Please write at least 10 characters so we can understand your request.';
    } else if (message.length > 5000) {
      nextErrors.message = 'Message must be 5,000 characters or fewer.';
    }

    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Website Inquiry – Aura Community ACT');
    const body = encodeURIComponent(
      `Name: ${form.name.trim() || '-'}\nEmail: ${form.email.trim() || '-'}\n\n${form.message.trim()}`,
    );
    return `mailto:${ORGANIZATION.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Anti-spam check 1: Honeypot field
    if (form.website.trim().length > 0) {
      setStatus('error');
      setStatusMessage('Unable to process this submission. Please contact us directly by email.');
      return;
    }

    // Anti-spam check 2: Instant bot submission guard (< 1.5s after mount)
    if (Date.now() - mountedAtRef.current < 1500) {
      setStatus('error');
      setStatusMessage('Please take a moment to complete the form before submitting.');
      return;
    }

    // Anti-spam check 3: Cooldown rate limit
    const elapsedSinceLast = Date.now() - lastSubmittedAtRef.current;
    if (lastSubmittedAtRef.current > 0 && elapsedSinceLast < COOLDOWN_MS) {
      const waitSeconds = Math.ceil((COOLDOWN_MS - elapsedSinceLast) / 1000);
      setStatus('error');
      setStatusMessage(`Please wait ${waitSeconds} seconds before sending another message.`);
      return;
    }

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      // Dynamically load Firebase only on form submission to keep initial load lightweight & SSR-safe
      const [{ doc, setDoc, serverTimestamp }, { db }] = await Promise.all([
        import('firebase/firestore'),
        import('../lib/firebase'),
      ]);

      const messageId = uuidv4();
      await setDoc(doc(db, 'contact_messages', messageId), {
        id: messageId,
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        status: 'unread',
        created_at: serverTimestamp(),
        updated_at: serverTimestamp(),
      });

      lastSubmittedAtRef.current = Date.now();
      setSubmittedRefId(messageId.slice(0, 8).toUpperCase());
      setStatus('success');
      setStatusMessage(
        'Your inquiry has been received and stored securely. We will review your message and respond via email.',
      );
      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
      });
      setErrors({});
    } catch (err) {
      console.error('Contact form submission failed:', err);
      setStatus('error');
      setStatusMessage(
        `We could not send your inquiry through the online form right now. Please email us directly at ${ORGANIZATION.email} or use the pre-filled email button below.`,
      );
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#111827] text-[#FFFFFF] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA] mb-3">
            Contact
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#FFFFFF] tracking-tight max-w-3xl mb-5">
            Contact Us
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
            Reach out to Aura Community ACT directly via email, phone, WhatsApp, or the inquiry form below to discuss websites, software, applications, or project collaboration.
          </p>
        </div>
      </section>

      {/* Direct Channels + Contact Form */}
      <section className="bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Official Contact Information */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <h2 className="font-display font-bold text-2xl text-[#111827] mb-2">
                  Direct Contact Channels
                </h2>
                <p className="text-sm sm:text-[15px] text-[#64748B] leading-relaxed">
                  Use any of our verified official contact channels below.
                </p>
              </div>

              {/* Email Card */}
              <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-[#EFF6FF] border border-[#E5E7EB] flex items-center justify-center text-[#0866D9] shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-base text-[#111827] mb-1">
                      Email
                    </h3>
                    <p className="font-mono-code text-sm text-[#1F2937] break-all mb-4">
                      {ORGANIZATION.email}
                    </p>
                    <a
                      href={`mailto:${ORGANIZATION.email}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-xs font-semibold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Mobile Phone Card */}
              <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-[#EFF6FF] border border-[#E5E7EB] flex items-center justify-center text-[#0866D9] shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-base text-[#111827] mb-1">
                      Mobile
                    </h3>
                    <p className="font-mono-code text-sm text-[#1F2937] mb-4">
                      {ORGANIZATION.phoneDisplay}
                    </p>
                    <a
                      href={ORGANIZATION.phoneHref}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#1F2937] text-xs font-semibold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#0866D9]" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-[#EFF6FF] border border-[#E5E7EB] flex items-center justify-center text-[#0866D9] shrink-0">
                    <MessageSquare className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-base text-[#111827] mb-1">
                      WhatsApp
                    </h3>
                    <p className="font-mono-code text-sm text-[#1F2937] mb-4">
                      {ORGANIZATION.whatsappDisplay}
                    </p>
                    <a
                      href={ORGANIZATION.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#1F2937] text-xs font-semibold transition-colors"
                    >
                      <span>Message on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#0866D9]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Validated Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6 sm:p-8 lg:p-10">
                <h2 className="font-display font-bold text-2xl text-[#111827] mb-2">
                  Send a Message
                </h2>
                <p className="text-sm text-[#64748B] mb-7">
                  Fill out the form below with details about your project or inquiry. All fields are required.
                </p>

                {status === 'success' && (
                  <div
                    role="status"
                    className="mb-6 rounded-md border border-[#0866D9]/30 bg-[#EFF6FF] p-4 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0866D9] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-sm text-[#1F2937]">
                      <p className="font-semibold text-[#111827] mb-0.5">
                        Inquiry received {submittedRefId ? `(Ref: ${submittedRefId})` : ''}
                      </p>
                      <p className="text-[#64748B]">{statusMessage}</p>
                    </div>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="mb-6 rounded-md border border-[#111827]/20 bg-[#F8FAFC] p-4 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-[#111827] shrink-0 mt-0.5" aria-hidden="true" />
                      <p className="text-sm text-[#1F2937]">{statusMessage}</p>
                    </div>
                    <div className="pl-8">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-xs font-semibold transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open Pre-filled Email to {ORGANIZATION.email}</span>
                      </a>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field hidden from human users */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Leave this field empty</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#111827] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        maxLength={120}
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] text-sm text-[#1F2937] placeholder:text-[#64748B]/70 focus:border-[#0866D9] transition-colors"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-[#111827]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#111827] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={254}
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] text-sm text-[#1F2937] placeholder:text-[#64748B]/70 focus:border-[#0866D9] transition-colors"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-[#111827]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-[#111827] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      maxLength={200}
                      value={form.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Website development, software inquiry, partnership, etc."
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] text-sm text-[#1F2937] placeholder:text-[#64748B]/70 focus:border-[#0866D9] transition-colors"
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-[#111827]">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#111827] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      minLength={10}
                      maxLength={5000}
                      value={form.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Tell us about your project scope, goals, or question..."
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] text-sm text-[#1F2937] placeholder:text-[#64748B]/70 focus:border-[#0866D9] transition-colors resize-y"
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-[#111827]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      By submitting this form, you agree to our{' '}
                      <Link to="/privacy-policy/" className="text-[#0866D9] hover:underline font-medium">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0866D9] hover:bg-[#0756B8] disabled:opacity-60 text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer shrink-0"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
