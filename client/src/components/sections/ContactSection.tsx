import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Github,
  Mail,
  MapPin,
  Send,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useToast } from '../../context/ToastContext';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';
import { ApiClientError, submitContact } from '../../services/api';
import type { ContactFormValues } from '../../types';
import { Button, Card, InputField, SectionHeading, TextArea } from '../common';

const noNewlines = (val: string) => !/[\r\n]/.test(val);

const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters')
    .refine(noNewlines, 'Name cannot contain line breaks'),
  email: z
    .email('Please enter a valid email address')
    .trim()
    .max(254, 'Email cannot exceed 254 characters')
    .refine(noNewlines, 'Email cannot contain line breaks'),
  subject: z
    .string()
    .trim()
    .min(3, 'Subject must be at least 3 characters')
    .max(150, 'Subject cannot exceed 150 characters')
    .refine(noNewlines, 'Subject cannot contain line breaks'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message cannot exceed 2000 characters'),
});

interface SubmissionFeedback {
  type: 'success' | 'partial' | 'error';
  message: string;
}

export function ContactSection() {
  const toast = useToast();
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    if (isSubmitting) return;
    setFeedback(null);

    try {
      const response = await submitContact(data);

      if (!response.success) {
        const msg = response.message || 'Could not deliver your message.';
        setFeedback({ type: 'error', message: msg });
        toast.error(msg, 'Submission Failed');
        return;
      }

      const emailSent = response.data?.emailSent ?? false;
      const savedToDatabase = response.data?.savedToDatabase ?? false;

      if (emailSent) {
        const msg = response.message || 'Your message has been sent.';
        setFeedback({ type: 'success', message: msg });
        toast.success(msg, 'Message Sent');
      } else if (savedToDatabase) {
        const msg =
          response.message ||
          'Your message was saved to the database, but email notification was not sent.';
        setFeedback({ type: 'partial', message: msg });
        toast.warning(msg, 'Saved Without Email');
      } else {
        const msg = response.message || 'Request completed.';
        setFeedback({ type: 'partial', message: msg });
        toast.info(msg);
      }

      reset();
    } catch (error) {
      if (error instanceof ApiClientError) {
        if (error.fieldErrors && error.fieldErrors.length > 0) {
          error.fieldErrors.forEach((item) => {
            if (
              item.field === 'name' ||
              item.field === 'email' ||
              item.field === 'subject' ||
              item.field === 'message'
            ) {
              setError(item.field, { type: 'server', message: item.message });
            }
          });
        }

        setFeedback({ type: 'error', message: error.message });
        toast.error(
          error.message,
          error.statusCode === 429 ? 'Rate Limit Exceeded' : 'Unable to Send'
        );
        return;
      }

      const fallbackMessage = 'An unexpected error occurred while submitting your message.';
      setFeedback({ type: 'error', message: fallbackMessage });
      toast.error(fallbackMessage, 'Error');
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-200/70 bg-slate-100/60 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          description="Have a question about my coursework or Student Management System? Send a message or connect via GitHub."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details / Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <Card variant="glass" padding="lg" className="h-full space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Contact Information
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  Connect directly via email or GitHub, or send a message using the contact form.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white/70 p-3.5 transition-colors hover:border-indigo-500/50 dark:border-slate-800/80 dark:bg-slate-950/60 dark:hover:border-indigo-400/50"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Github className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      GitHub
                    </p>
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      github.com/zeaman765-design
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white/70 p-3.5 transition-colors hover:border-indigo-500/50 dark:border-slate-800/80 dark:bg-slate-950/60 dark:hover:border-indigo-400/50"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      {PORTFOLIO_PROFILE.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white/70 p-3.5 dark:border-slate-800/80 dark:bg-slate-950/60">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      {PORTFOLIO_PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Accessible Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <Card variant="glass" padding="lg">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
                aria-label="Contact form"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <InputField
                    label="Full Name"
                    placeholder="Your full name"
                    required
                    disabled={isSubmitting}
                    leftIcon={<User className="h-4 w-4" />}
                    error={errors.name?.message}
                    {...register('name')}
                  />

                  <InputField
                    label="Email Address"
                    type="email"
                    placeholder="you@example.com"
                    required
                    disabled={isSubmitting}
                    leftIcon={<Mail className="h-4 w-4" />}
                    error={errors.email?.message}
                    {...register('email')}
                  />
                </div>

                <InputField
                  label="Subject"
                  placeholder="What would you like to discuss?"
                  required
                  disabled={isSubmitting}
                  error={errors.subject?.message}
                  {...register('subject')}
                />

                <TextArea
                  label="Message"
                  placeholder="Write your message here (minimum 10 characters)..."
                  rows={5}
                  required
                  disabled={isSubmitting}
                  error={errors.message?.message}
                  {...register('message')}
                />

                {feedback && (
                  <div
                    role="status"
                    className={
                      feedback.type === 'success'
                        ? 'flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-700 dark:text-emerald-300'
                        : feedback.type === 'partial'
                          ? 'flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-sm text-amber-800 dark:text-amber-300'
                          : 'flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-700 dark:text-rose-300'
                    }
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                    ) : feedback.type === 'partial' ? (
                      <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{feedback.message}</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={isSubmitting}
                    rightIcon={<Send className="h-4 w-4" />}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
