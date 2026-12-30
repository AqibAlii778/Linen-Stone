import { useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS } from '../data/restaurant';
import {
  buildGeneralWhatsAppUrl,
  buildWhatsAppUrl,
  formatContactMessage,
  openExternalLink,
} from '../utils/whatsapp';

interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface ContactErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [draftUrl, setDraftUrl] = useState<string | null>(null);

  const previewText = useMemo(() => {
    if (!form.name && !form.phone && !form.email && !form.message) {
      return `Hello ${BUSINESS.name}, I have a question about dining or ordering.`;
    }
    return formatContactMessage({
      name: form.name || '—',
      phone: form.phone || '—',
      email: form.email || '—',
      message: form.message || '—',
    });
  }, [form]);

  const updateField = <K extends keyof ContactFormState>(
    field: K,
    value: string,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setDraftUrl(null);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const url = buildWhatsAppUrl(formatContactMessage(form));
    setDraftUrl(url);
    openExternalLink(url);
  };

  return (
    <div className="bg-[#141412] py-16 sm:py-20 animate-fade-in">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#2a2822] pb-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#D4A548]">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#F5EFE6] sm:text-5xl lg:text-6xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#C2B8A8]">
            Send us a table inquiry, menu question, or event request. Submitting
            this form prepares your message directly in WhatsApp so you can send
            it straight to our team.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Validated Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 rounded-sm border border-[#2a2822] bg-[#1b1a17] p-6 sm:p-8"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[#C2B8A8]"
                  >
                    Name <span className="text-[#D4A548]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full min-h-[44px] rounded-sm border bg-[#141412] px-3.5 py-2 text-sm text-[#F5EFE6] placeholder:text-[#7c7467] focus:border-[#D4A548] focus:outline-none ${
                      errors.name ? 'border-red-400' : 'border-[#312e28]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-medium text-[#C2B8A8]"
                  >
                    Phone <span className="text-[#D4A548]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+92 300 0000000"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full min-h-[44px] rounded-sm border bg-[#141412] px-3.5 py-2 text-sm tabular-nums text-[#F5EFE6] placeholder:text-[#7c7467] focus:border-[#D4A548] focus:outline-none ${
                      errors.phone ? 'border-red-400' : 'border-[#312e28]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-[#C2B8A8]"
                >
                  Email <span className="text-[#D4A548]">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full min-h-[44px] rounded-sm border bg-[#141412] px-3.5 py-2 text-sm text-[#F5EFE6] placeholder:text-[#7c7467] focus:border-[#D4A548] focus:outline-none ${
                    errors.email ? 'border-red-400' : 'border-[#312e28]'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#C2B8A8]"
                >
                  Message <span className="text-[#D4A548]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Tell us about your inquiry, preferred date, group size, or dietary needs..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full rounded-sm border bg-[#141412] px-3.5 py-2.5 text-sm text-[#F5EFE6] placeholder:text-[#7c7467] focus:border-[#D4A548] focus:outline-none ${
                    errors.message ? 'border-red-400' : 'border-[#312e28]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#D4A548] px-6 py-3 text-sm font-semibold text-[#141412] transition-colors hover:bg-[#E0B866] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Continue on WhatsApp</span>
              </button>

              {draftUrl && (
                <div
                  role="status"
                  className="rounded-sm border border-[#D4A548]/50 bg-[#232018] p-4 text-sm text-[#F5EFE6]"
                >
                  <p>
                    Your message is drafted and ready in WhatsApp. Nothing has
                    been sent automatically — please tap send in WhatsApp to
                    reach us.
                  </p>
                  <a
                    href={draftUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[#D4A548] underline underline-offset-4 hover:text-[#E0B866]"
                  >
                    <span>Open WhatsApp Draft</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Direct Details & WhatsApp Preview */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-5 border-t border-[#2a2822] pt-6 lg:border-t-0 lg:pt-0">
              <h2 className="font-serif text-3xl font-medium text-[#F5EFE6]">
                Direct Contact
              </h2>

              <dl className="space-y-4 text-sm text-[#C2B8A8]">
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A548]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#9c9282]">WhatsApp &amp; Phone</dt>
                    <dd className="mt-0.5 font-medium tabular-nums text-[#F5EFE6]">
                      <a
                        href={buildGeneralWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#D4A548] transition-colors"
                      >
                        {BUSINESS.displayPhone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A548]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#9c9282]">Email</dt>
                    <dd className="mt-0.5 font-medium text-[#F5EFE6]">
                      {BUSINESS.email}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A548]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#9c9282]">Address &amp; Hours</dt>
                    <dd className="mt-0.5 font-medium text-[#F5EFE6]">
                      {BUSINESS.addressDetail}
                    </dd>
                    <dd className="mt-0.5 text-xs tabular-nums text-[#C2B8A8]">
                      {BUSINESS.openingHours.days}, {BUSINESS.openingHours.hours}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-sm border border-[#2a2822] bg-[#191815] p-5">
              <p className="text-xs font-semibold tracking-wider text-[#D4A548]">
                WhatsApp Message Preview
              </p>
              <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#E3DACB]">
                {previewText}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
