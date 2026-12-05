import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';

const CONVERSATION_TOPICS = [
  'Concierge Primary Care',
  'Second Opinion / Complex Care',
  'Weight & Hormone Care',
  'General Practice Questions',
] as const;

interface LookSeeFormProps {
  buttonLabel?: string;
  variant?: 'card' | 'minimal' | 'embedded';
  showFocusSelector?: boolean;
}

export const LookSeeForm: React.FC<LookSeeFormProps> = ({
  buttonLabel = 'Request My Free 15-Minute Look-See',
  variant = 'card',
  showFocusSelector = false,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>(CONVERSATION_TOPICS[0]);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    topic?: string;
  } | null>(null);

  const isNameValid = name.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const validate = () => {
    const nextErrors: { name?: string; email?: string } = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter at least 2 characters for your name.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    // Prototype-only simulation: zero live network transmission or medical data storage.
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({
        name: name.trim(),
        email: email.trim(),
        topic: showFocusSelector ? selectedTopic : undefined,
      });
    }, 450);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setName('');
    setEmail('');
    setErrors({});
  };

  const wrapperClasses =
    variant === 'card'
      ? 'rounded-editorial border border-hairline bg-surface p-6 sm:p-8 lg:p-10'
      : 'w-full';

  return (
    <div className={wrapperClasses}>
      <AnimatePresence mode="wait">
        {submittedData ? (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            role="status"
            aria-live="polite"
            className="flex flex-col gap-4"
          >
            <div className="flex items-start gap-3.5">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-petrol" aria-hidden="true" />
              <div className="flex flex-col gap-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                  Prototype Demonstration Confirmation
                </p>
                <h3 className="font-editorial text-[28px] leading-tight text-petrol">
                  Thank you, {submittedData.name}.
                </h3>
                {submittedData.topic && (
                  <p className="text-[13.5px] font-medium text-gold-ink">
                    Conversation focus selected: {submittedData.topic}
                  </p>
                )}
                <p className="text-[16px] leading-[1.7] text-ink">
                  In the live website, your Look-See inquiry for{' '}
                  <span className="font-medium text-petrol">{submittedData.email}</span> would be
                  sent to the practice team so {SITE_CONFIG.contact.staffContactName} can reach out
                  to arrange a convenient time for your complimentary 15-minute Look-See with{' '}
                  {SITE_CONFIG.physician.fullName}.
                </p>
                <p className="text-[14.5px] leading-[1.6] text-muted">
                  This form does not automatically book an appointment. Because this is a design
                  prototype, no personal data has been transmitted or stored. If you would like to
                  speak directly with the practice right away, please call{' '}
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="font-medium text-petrol underline underline-offset-4"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                  .
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center border-b border-petrol pb-0.5 text-[14px] font-medium text-petrol transition-opacity hover:opacity-75"
                  >
                    Submit another inquiry preview
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
          >
            {showFocusSelector && (
              <fieldset className="flex flex-col gap-2.5 border-0 p-0 m-0">
                <legend className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">
                  What brings you here? <span className="font-normal text-muted">(Optional focus)</span>
                </legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {CONVERSATION_TOPICS.map((topic) => {
                    const isSelected = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        aria-pressed={isSelected}
                        className={`flex items-center justify-between gap-2 rounded-editorial border px-3.5 py-2.5 text-left text-[13.5px] transition-all duration-200 ${
                          isSelected
                            ? 'border-petrol bg-ivory font-medium text-petrol'
                            : 'border-hairline bg-surface text-muted hover:border-gold/70 hover:text-petrol'
                        }`}
                      >
                        <span className="leading-snug">{topic}</span>
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border transition-colors ${
                            isSelected
                              ? 'border-petrol bg-petrol text-surface'
                              : 'border-hairline bg-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          {isSelected && <Check className="h-2.5 w-2.5" strokeWidth={2.5} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            <div>
              <label
                htmlFor="looksee-name"
                className="block text-[12.5px] font-medium uppercase tracking-[0.14em] text-ink"
              >
                Your name
              </label>
              <div className="group/input relative mt-2">
                <input
                  id="looksee-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'looksee-name-error' : undefined}
                  placeholder="Full name"
                  className="peer w-full rounded-editorial border border-hairline bg-ivory/45 px-4 py-3.5 pr-10 text-[16px] text-ink placeholder:text-muted/60 transition-all duration-300 hover:border-gold/70 focus:border-petrol focus:bg-surface focus:shadow-[0_8px_24px_-12px_rgba(20,45,54,0.22)] focus:outline-none"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 rounded-b-editorial bg-gold transition-transform duration-300 peer-focus:scale-x-100"
                />
                {isNameValid && !errors.name && (
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gold-ink"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </motion.span>
                )}
              </div>
              {errors.name && (
                <p
                  id="looksee-name-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-[13.5px] text-danger"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="looksee-email"
                className="block text-[12.5px] font-medium uppercase tracking-[0.14em] text-ink"
              >
                Your email address
              </label>
              <div className="group/input relative mt-2">
                <input
                  id="looksee-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'looksee-email-error' : undefined}
                  placeholder="name@example.com"
                  className="peer w-full rounded-editorial border border-hairline bg-ivory/45 px-4 py-3.5 pr-10 text-[16px] text-ink placeholder:text-muted/60 transition-all duration-300 hover:border-gold/70 focus:border-petrol focus:bg-surface focus:shadow-[0_8px_24px_-12px_rgba(20,45,54,0.22)] focus:outline-none"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 rounded-b-editorial bg-gold transition-transform duration-300 peer-focus:scale-x-100"
                />
                {isEmailValid && !errors.email && (
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gold-ink"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </motion.span>
                )}
              </div>
              {errors.email && (
                <p
                  id="looksee-email-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-[13.5px] text-danger"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-editorial bg-petrol px-6 py-4 text-[14.5px] font-medium tracking-[0.01em] text-surface shadow-[0_10px_24px_-12px_rgba(20,45,54,0.45)] transition-colors duration-300 hover:bg-petrol-hover disabled:cursor-not-allowed disabled:opacity-65"
            >
              <span>{isSubmitting ? 'Submitting Request...' : buttonLabel}</span>
              {!isSubmitting && (
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              )}
            </motion.button>

            <p className="text-[13.5px] leading-[1.6] text-muted">
              Once you submit your details, we will contact you to arrange a convenient time.
            </p>

            <p className="border-t border-hairline pt-4 text-[12.5px] italic leading-[1.6] text-muted">
              Please do not include private medical details or urgent health concerns in this form.
              This form is for appointment requests, not medical advice or emergency care.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
