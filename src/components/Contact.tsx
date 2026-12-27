import { useRef, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { profile } from '../data/portfolioData';
import { getSupabaseClient } from '../lib/supabase';

interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<ContactFormState>({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(
    null,
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const supabase = await getSupabaseClient();
      if (!supabase) {
        setFeedback({
          kind: 'error',
          text: 'The contact form is not configured yet. Please email me directly.',
        });
        return;
      }

      const { error } = await supabase.from('contact_messages').insert({
        name: formState.name.trim(),
        email: formState.email.trim(),
        message: formState.message.trim(),
      });

      if (error) {
        throw error;
      }

      setFeedback({ kind: 'success', text: 'Thanks for reaching out! Your message was sent.' });
      setFormState({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setFeedback({
        kind: 'error',
        text: 'Your message could not be sent. Please try again or email me directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-16 md:py-[88px]">
      <div className="mx-auto w-full max-w-[1120px] px-6">
        <motion.div
          className="grid grid-cols-1 items-start gap-9 lg:grid-cols-2"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div>
            <span className="mb-2 inline-block text-[0.8rem] font-semibold tracking-[0.12em] text-indigo-600 uppercase dark:text-indigo-400">
              Get In Touch
            </span>
            <h2 className="m-0 text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-bold tracking-[-0.025em]">
              Let&apos;s build something together
            </h2>
            <p className="mt-3.5 mb-6 max-w-[460px] leading-relaxed text-slate-600 dark:text-gray-400">
              Have a project in mind, a role that might be a fit, or just want to say hello?
              Send a message or reach out directly via email.
            </p>

            <div className="flex max-w-[440px] items-center justify-between gap-3 rounded-xl border border-slate-900/10 bg-white px-3.5 py-3 dark:border-white/10 dark:bg-[#121622]">
              <div className="flex items-center gap-2.5 overflow-hidden text-[0.93rem] font-medium text-ellipsis">
                <Mail size={18} className="shrink-0" />
                <span className="truncate">{profile.email}</span>
              </div>
              <button
                type="button"
                className="btn-3d-secondary-sm shrink-0"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <motion.form
            className="flex flex-col gap-4 rounded-2xl border border-slate-900/10 bg-white/90 p-[26px] shadow-[0_18px_40px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-white/10 dark:bg-[#121622]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className="text-[0.86rem] font-semibold">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Jane Doe"
                className="w-full rounded-[10px] border border-slate-900/20 bg-slate-50 px-3.5 py-[11px] text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-indigo-600 focus:ring-3 focus:ring-indigo-600/15 dark:border-white/16 dark:bg-[#0b0d14] dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                maxLength={120}
                disabled={isSubmitting}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className="text-[0.86rem] font-semibold">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="jane@company.com"
                className="w-full rounded-[10px] border border-slate-900/20 bg-slate-50 px-3.5 py-[11px] text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-indigo-600 focus:ring-3 focus:ring-indigo-600/15 dark:border-white/16 dark:bg-[#0b0d14] dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                maxLength={254}
                disabled={isSubmitting}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-message" className="text-[0.86rem] font-semibold">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell me about your project or idea..."
                className="w-full rounded-[10px] border border-slate-900/20 bg-slate-50 px-3.5 py-[11px] text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-indigo-600 focus:ring-3 focus:ring-indigo-600/15 dark:border-white/16 dark:bg-[#0b0d14] dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                maxLength={4000}
                disabled={isSubmitting}
                required
              />
            </div>

            <button type="submit" className="btn-3d-primary w-full" disabled={isSubmitting}>
              <Send size={16} />
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>

            {feedback && (
              <p
                className={`m-0 rounded-[10px] border px-3 py-2.5 text-[0.88rem] ${
                  feedback.kind === 'success'
                    ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                    : 'border-red-500/35 bg-red-500/10 text-red-600 dark:text-red-400'
                }`}
                role={feedback.kind === 'success' ? 'status' : 'alert'}
              >
                {feedback.text}
              </p>
            )}
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
