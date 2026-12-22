import React, { useId, useState } from 'react';
import { CheckCircle2, AlertCircle, ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';

const CONVERSATION_TOPICS = [
  'Concierge Primary Care',
  'Second Opinion / Complex Care',
  'Weight & Hormone Care',
  'General Practice Questions',
] as const;

const MESSAGE_LIMIT = 500;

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
  const [message, setMessage] = useState('');
  const messageId = useId();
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
    setMessage('');
    setErrors({});
  };

  const wrapperClasses =
    variant === 'card'
      ? 'rounded-editorial border border-border-default bg-bg-card p-6 sm:p-8 lg:p-10'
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
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-bg-soft-green text-brand-green-text">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep-blue">
                  Prototype Demonstration Confirmation
                </p>
                <h3 className="font-editorial text-[28px] leading-tight text-brand-navy">
                  Thank you, {submittedData.name}.
                </h3>
                {submittedData.topic && (
                  <p className="text-[13.5px] font-medium text-brand-deep-blue">
                    Conversation focus selected: {submittedData.topic}
                  </p>
                )}
                <p className="text-[16px] leading-[1.7] text-body-text">
                  In the live website, your Look-See inquiry for{' '}
                  <span className="font-medium text-brand-navy">{submittedData.email}</span> would be
                  sent to the practice team so {SITE_CONFIG.contact.staffContactName} can reach out
                  to arrange a convenient time for your complimentary 15-minute Look-See with{' '}
                  {SITE_CONFIG.physician.fullName}.
                </p>
                <p className="text-[14.5px] leading-[1.6] text-body-text">
                  This form does not automatically book an appointment. Because this is a design
                  prototype, no personal data has been transmitted or stored. If you would like to
                  speak directly with the practice right away, please call{' '}
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="font-medium text-brand-deep-blue underline underline-offset-4 transition-colors hover:text-brand-blue-hover"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                  .
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center border-b border-brand-blue pb-0.5 text-[14px] font-medium text-brand-deep-blue transition-colors hover:border-brand-blue-hover hover:text-brand-blue-hover"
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
                <legend className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brand-navy">
                  What brings you here? <span className="font-normal text-body-text">(Optional focus)</span>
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
                            ? 'border-brand-green-text bg-bg-soft-green font-medium text-brand-navy'
                            : 'border-border-default bg-bg-main text-body-text hover:border-brand-blue/70 hover:text-brand-navy'
                        }`}
                      >
                        <span className="leading-snug">{topic}</span>
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border transition-colors ${
                            isSelected
                              ? 'border-brand-green-text bg-brand-green text-brand-navy'
                              : 'border-border-control bg-transparent'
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
                className="block text-[12.5px] font-medium uppercase tracking-[0.14em] text-brand-navy"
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
                  className="w-full rounded-editorial border border-border-control bg-bg-main px-4 py-3.5 pr-10 text-[16px] text-brand-navy placeholder:text-placeholder-text transition-colors duration-300 hover:border-brand-deep-blue focus:border-brand-deep-blue shadow-ilc-input-focus"
                />
                {isNameValid && !errors.name && (
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-green-text"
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
                className="block text-[12.5px] font-medium uppercase tracking-[0.14em] text-brand-navy"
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
                  className="w-full rounded-editorial border border-border-control bg-bg-main px-4 py-3.5 pr-10 text-[16px] text-brand-navy placeholder:text-placeholder-text transition-colors duration-300 hover:border-brand-deep-blue focus:border-brand-deep-blue shadow-ilc-input-focus"
                />
                {isEmailValid && !errors.email && (
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-green-text"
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

            <div>
              <label
                htmlFor={messageId}
                className="flex items-baseline justify-between gap-3 text-[12.5px] font-medium uppercase tracking-[0.14em] text-brand-navy"
              >
                <span>
                  Your message{' '}
                  <span className="font-normal normal-case tracking-normal text-body-text">(optional)</span>
                </span>
                <span
                  className={`tabular-nums text-[12px] font-normal normal-case tracking-normal ${
                    message.length >= MESSAGE_LIMIT ? 'text-danger' : 'text-placeholder-text'
                  }`}
                  aria-hidden="true"
                >
                  {message.length}/{MESSAGE_LIMIT}
                </span>
              </label>
              <textarea
                id={messageId}
                name="message"
                rows={4}
                maxLength={MESSAGE_LIMIT}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us briefly what you would like to talk about, or the best time to reach you."
                className="mt-2 block w-full resize-y rounded-editorial border border-border-control bg-bg-main px-4 py-3.5 text-[16px] leading-[1.6] text-brand-navy placeholder:text-placeholder-text transition-colors duration-300 hover:border-brand-deep-blue focus:border-brand-deep-blue shadow-ilc-input-focus"
              />
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="ilc-primary-button group inline-flex w-full items-center justify-center gap-2.5 rounded-editorial px-5 py-4 text-[14.5px] tracking-[0.01em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-65 sm:px-6"
            >
              <span>{isSubmitting ? 'Submitting Request...' : buttonLabel}</span>
              {!isSubmitting && (
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              )}
            </motion.button>

            <p className="text-[13.5px] leading-[1.6] text-body-text">
              Once you submit your details, we will contact you to arrange a convenient time.
            </p>

            <p className="border-t border-border-default pt-4 text-[12.5px] italic leading-[1.6] text-body-text">
              Please do not include private medical details or urgent health concerns in this form.
              This form is for appointment requests, not medical advice or emergency care.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
