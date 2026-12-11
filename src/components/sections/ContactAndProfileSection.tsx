import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PERSONAL_INFO } from '../../data/portfolio';
import { assetUrl } from '../../lib/assetUrl';
import { AnimatedPersonalName } from '../AnimatedPersonalName';
import { GithubIcon, InstagramIcon } from '../BrandIcons';
import { MagneticButton } from '../MagneticButton';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_FALLBACK_KEY = '28a938fb-e49e-4aeb-ace8-bef54a3f37cb';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactAndProfileSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback if clipboard is unavailable
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (formData.botcheck) return;
    if (!validate()) return;

    setStatus('submitting');
    try {
      const accessKey =
        import.meta.env.VITE_WEB3FORMS_KEY || WEB3FORMS_FALLBACK_KEY;
      const trimmedName = formData.name.trim();

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Portfolio Message from ${trimmedName}`,
          from_name: trimmedName,
          name: trimmedName,
          email: formData.email.trim(),
          topic: formData.subject.trim(),
          message: formData.message.trim(),
          botcheck: formData.botcheck,
        }),
      });

      const data = (await response.json()) as { success?: boolean };
      if (!response.ok || !data.success) {
        throw new Error('Web3Forms submission failed');
      }

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        botcheck: false,
      });
      setErrors({});
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          <span className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
            06 // Connect &amp; Collaborate
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
            {PERSONAL_INFO.contactHeading}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            {PERSONAL_INFO.contactDescription}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Developer Profile Card */}
          <div className="reveal lg:col-span-5">
            <div className="glass-surface relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-sky-500/15 blur-3xl"
              />

              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] tracking-[0.22em] text-sky-600 uppercase dark:text-sky-400">
                  Developer Profile Card
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[10px] text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </span>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="group/photo relative shrink-0">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-sky-500/35 via-indigo-500/25 to-purple-500/30 opacity-75 blur-md transition-opacity duration-500 group-hover/photo:opacity-100"
                  />
                  <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-slate-900/15 bg-slate-100 p-0.5 ring-1 ring-white/20 transition-all duration-500 group-hover/photo:border-sky-400/60 dark:border-white/20 dark:bg-[#0b0d14]">
                    <img
                      src={assetUrl('images/hazim-profile.jpg')}
                      alt="Hazim Bashir Faqeer"
                      className="h-full w-full rounded-[14px] object-cover object-top transition-transform duration-500 group-hover/photo:scale-[1.05]"
                    />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="sr-only">{PERSONAL_INFO.fullName}</h3>
                  <AnimatedPersonalName variant="full" showStyleLabel />
                  <p className="mt-1.5 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-300">
                    {PERSONAL_INFO.professionalTitle}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-900/10 pt-5 text-sm dark:border-white/10">
                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                  <MapPin className="h-4 w-4 shrink-0 text-sky-500 dark:text-sky-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-900/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex min-w-0 items-center gap-2.5 text-slate-800 hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-400"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-sky-500 dark:text-sky-400" />
                    <span className="truncate font-mono-tech text-xs">
                      {PERSONAL_INFO.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-900/10 bg-slate-100 px-2.5 py-1.5 font-mono-tech text-[11px] font-medium text-slate-800 transition-colors hover:bg-slate-200 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-slate-900/10 bg-white/70 p-3 text-slate-800 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
                >
                  <span className="flex items-center gap-2.5">
                    <GithubIcon className="h-4 w-4 text-slate-900 dark:text-white" />
                    <span className="font-mono-tech text-xs">
                      github.com/{PERSONAL_INFO.githubHandle}
                    </span>
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    GitHub
                  </span>
                </a>

                <a
                  href={PERSONAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-slate-900/10 bg-white/70 p-3 text-slate-800 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
                >
                  <span className="flex items-center gap-2.5">
                    <InstagramIcon className="h-4 w-4 text-pink-500" />
                    <span className="font-mono-tech text-xs">
                      {PERSONAL_INFO.instagramHandle}
                    </span>
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Instagram
                  </span>
                </a>
              </div>

              <div className="mt-6 rounded-2xl border border-slate-900/10 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-white/[0.02]">
                <div className="font-mono-tech text-[10px] tracking-widest text-slate-500 uppercase dark:text-slate-400">
                  Personal Motto
                </div>
                <div className="font-display mt-1 text-base font-semibold text-slate-950 dark:text-white">
                  {PERSONAL_INFO.motto}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form via Web3Forms */}
          <div className="reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-surface rounded-3xl p-6 sm:p-8"
            >
              {/* Hidden Honeypot Field for Spam Protection */}
              <input
                type="checkbox"
                name="botcheck"
                checked={formData.botcheck}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, botcheck: e.target.checked }))
                }
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData((p) => ({ ...p, name: e.target.value }));
                      if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                    }}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-slate-900/15 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-sky-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:focus:border-sky-400"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData((p) => ({ ...p, email: e.target.value }));
                      if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-900/15 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-sky-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:focus:border-sky-400"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => {
                    setFormData((p) => ({ ...p, subject: e.target.value }));
                    if (errors.subject) setErrors((p) => ({ ...p, subject: '' }));
                  }}
                  placeholder="Project inquiry, collaboration, or idea"
                  className="w-full rounded-xl border border-slate-900/15 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-sky-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:focus:border-sky-400"
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData((p) => ({ ...p, message: e.target.value }));
                    if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                  }}
                  placeholder="Tell me about your project or idea..."
                  className="w-full resize-none rounded-xl border border-slate-900/15 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-sky-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:focus:border-sky-400"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-65 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </MagneticButton>

                <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                  Direct delivery — no email client needed
                </span>
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>Message sent successfully! I&apos;ll get back to you soon.</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Unable to send message right now. Please email me directly at{' '}
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-semibold underline"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                    .
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
