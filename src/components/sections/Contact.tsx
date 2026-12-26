import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  botcheck: string; // honeypot
}

type FormErrors = Partial<Record<keyof FormValues, string>>;
type SubmitState = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: '',
};

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  const isBackendConfigured = Boolean(CONTACT_ENDPOINT?.trim() || WEB3FORMS_KEY?.trim());

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!data.message.trim() || data.message.trim().length < 15) {
      next.message = 'Please write a message of at least 15 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState === 'error' || submitState === 'unconfigured') {
      setSubmitState('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitState === 'submitting') return;
    if (values.botcheck) return;

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!isBackendConfigured) {
      setSubmitState('unconfigured');
      setFeedbackMessage(
        'Form validation passed, but no email delivery key is configured in this build. Please use the email fallback button below to send your message directly.',
      );
      return;
    }

    setSubmitState('submitting');
    setFeedbackMessage('');

    try {
      const usingCustomEndpoint = Boolean(CONTACT_ENDPOINT?.trim());
      const endpoint = CONTACT_ENDPOINT?.trim() || 'https://api.web3forms.com/submit';
      const payload = usingCustomEndpoint
        ? {
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }
        : {
            access_key: WEB3FORMS_KEY?.trim(),
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
            from_name: 'Suraj Matole Portfolio',
          };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok) {
        throw new Error(data?.message || `Request failed with status ${response.status}`);
      }

      if (usingCustomEndpoint ? data?.success === false : data?.success !== true) {
        throw new Error(data?.message || 'Submission was not confirmed by the email service.');
      }

      setSubmitState('success');
      setFeedbackMessage('Thank you — your message was delivered successfully. I will reply soon.');
      setValues(INITIAL_VALUES);
    } catch (err) {
      setSubmitState('error');
      setFeedbackMessage(
        err instanceof Error
          ? `Message could not be sent (${err.message}). Please try again or use the email fallback below.`
          : 'Message could not be sent due to a network error. Please try again or use the email fallback below.',
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#A7ADB7]/14 bg-[#0F1116] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Contact"
          title="Have an idea or opportunity? Let's connect."
          description="Always open to connecting with developers, internship recruiters, and teams building reliable software."
          align="between"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 flex-col justify-between space-y-6 lg:col-span-5"
          >
            <div className="space-y-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[#A7ADB7]/14 bg-[#17191F] p-5 transition hover:border-[#A7ADB7]/38"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#A7ADB7]/20 bg-[#090A0D] text-[#C6283D]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#737984]">
                      Email
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-[#F4F4F5]">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#737984] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4F4F5]" />
              </a>

              <a
                href={PROFILE.phoneHref}
                className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[#A7ADB7]/14 bg-[#17191F] p-5 transition hover:border-[#A7ADB7]/38"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#A7ADB7]/20 bg-[#090A0D] text-[#C6283D]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#737984]">
                      Phone
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#F4F4F5]">{PROFILE.phone}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#737984] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4F4F5]" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[#A7ADB7]/14 bg-[#17191F] p-5 transition hover:border-[#A7ADB7]/38"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#A7ADB7]/20 bg-[#090A0D] text-[#C6283D]">
                    <Github className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#737984]">
                      GitHub
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-[#F4F4F5]">
                      github.com/Surajmatole
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#737984] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4F4F5]" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[#A7ADB7]/14 bg-[#17191F] p-5 transition hover:border-[#A7ADB7]/38"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#A7ADB7]/20 bg-[#090A0D] text-[#C6283D]">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#737984]">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-[#F4F4F5]">
                      linkedin.com/in/suraj-matole-471003323
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#737984] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F4F4F5]" />
              </a>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-titanium inline-flex flex-1 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#A7ADB7]/26 bg-[#17191F] px-5 py-3 text-sm font-medium text-[#F4F4F5] transition hover:border-[#C6283D]/70"
                >
                  <Mail className="h-4 w-4 text-[#C6283D]" />
                  <span>Email Me</span>
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-[#A7ADB7]/14 bg-[#090A0D] p-5">
              <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#F4F4F5]">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-[#C6283D]" />
                Availability
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#A7ADB7]">
                Open to software engineering and AI/ML internship opportunities, collaborative
                builds, and technical conversations.
              </p>
            </div>
          </motion.div>

          {/* Right Functional Web3Forms Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            noValidate
            className="min-w-0 rounded-2xl border border-[#A7ADB7]/16 bg-[#17191F] p-6 sm:p-8 lg:col-span-7"
          >
            <input
              type="text"
              name="botcheck"
              value={values.botcheck}
              onChange={(e) => handleChange('botcheck', e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#A7ADB7]"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full rounded-md border bg-[#090A0D] px-4 py-3 text-sm text-[#F4F4F5] placeholder-[#737984] transition focus:outline-none ${
                    errors.name
                      ? 'border-[#C6283D] focus:border-[#C6283D]'
                      : 'border-[#A7ADB7]/18 focus:border-[#A7ADB7]/60'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#E57380]" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#A7ADB7]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full rounded-md border bg-[#090A0D] px-4 py-3 text-sm text-[#F4F4F5] placeholder-[#737984] transition focus:outline-none ${
                    errors.email
                      ? 'border-[#C6283D] focus:border-[#C6283D]'
                      : 'border-[#A7ADB7]/18 focus:border-[#A7ADB7]/60'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-[#E57380]" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#A7ADB7]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={values.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                placeholder="Internship inquiry, collaboration, or project idea"
                aria-invalid={Boolean(errors.subject)}
                className={`w-full rounded-md border bg-[#090A0D] px-4 py-3 text-sm text-[#F4F4F5] placeholder-[#737984] transition focus:outline-none ${
                  errors.subject
                    ? 'border-[#C6283D] focus:border-[#C6283D]'
                    : 'border-[#A7ADB7]/18 focus:border-[#A7ADB7]/60'
                }`}
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-[#E57380]" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#A7ADB7]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Tell me about your idea, opportunity, or question..."
                aria-invalid={Boolean(errors.message)}
                className={`w-full resize-none rounded-md border bg-[#090A0D] px-4 py-3 text-sm leading-relaxed text-[#F4F4F5] placeholder-[#737984] transition focus:outline-none ${
                  errors.message
                    ? 'border-[#C6283D] focus:border-[#C6283D]'
                    : 'border-[#A7ADB7]/18 focus:border-[#A7ADB7]/60'
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-[#E57380]" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            {submitState === 'success' && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2.5 rounded-md border border-[#A7ADB7]/35 bg-[#090A0D] px-4 py-3 text-sm text-[#F4F4F5]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4F4F5]" />
                <span>{feedbackMessage}</span>
              </div>
            )}

            {(submitState === 'error' || submitState === 'unconfigured') && (
              <div
                role="alert"
                className="mt-5 flex flex-col gap-3 rounded-md border border-[#C6283D]/55 bg-[#C6283D]/10 px-4 py-3 text-sm leading-relaxed text-[#F4F4F5]"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C6283D]" />
                  <span>{feedbackMessage}</span>
                </div>
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    values.subject.trim() || 'Portfolio Inquiry',
                  )}&body=${encodeURIComponent(
                    `Hi Suraj,\n\n${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`,
                  )}`}
                  className="inline-flex w-fit items-center gap-2 rounded-md border border-[#A7ADB7]/30 bg-[#090A0D] px-4 py-1.5 text-xs font-medium text-[#F4F4F5] transition hover:border-[#C6283D]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C6283D]" />
                  <span>Open Pre-filled Draft in Email App</span>
                </a>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[10.5px] text-[#737984]">
                {isBackendConfigured
                  ? 'Live Web3Forms delivery enabled.'
                  : 'Endpoint setup required (.env.example)'}
              </p>
              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="btn-crimson inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitState === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
