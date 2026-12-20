import React, { useState } from 'react';
import {
  ArrowUp,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ExternalLink,
  FileDown,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { assetUrl, PROFILE } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

interface ActionFooterProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export const ActionFooter: React.FC<ActionFooterProps> = ({ onCopyEmail, emailCopied }) => {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'fallback'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buildGmailComposeHref = () => {
    const subject = `[Portfolio] Message from ${name.trim() || 'Visitor'}`;
    const body = `${message.trim()}\n\n—\nFrom: ${name.trim() || 'Not specified'}\nReply Email: ${senderEmail.trim() || 'Not specified'}`;
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const buildMailtoHref = () => {
    const subject = `[Portfolio] Message from ${name.trim() || 'Visitor'}`;
    const body = `${message.trim()}\n\n—\nFrom: ${name.trim() || 'Not specified'}\nReply Email: ${senderEmail.trim() || 'Not specified'}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck) return;

    const cleanName = name.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setStatus('fallback');
      setFeedbackMsg('Please fill in your name, email, and message before sending.');
      return;
    }

    const accessKey = PROFILE.web3formsAccessKey.trim();
    if (!accessKey) {
      setStatus('fallback');
      setFeedbackMsg(
        'Direct API relay key is not configured yet — send your drafted message in one click below:'
      );
      return;
    }

    setStatus('submitting');
    setFeedbackMsg('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: `${PROFILE.name} Portfolio`,
          subject: `[Portfolio] Message from ${cleanName}`,
          name: cleanName,
          email: cleanEmail,
          replyto: cleanEmail,
          message: cleanMessage,
          botcheck: false,
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && result.success) {
        setStatus('success');
        setName('');
        setSenderEmail('');
        setMessage('');
        setFeedbackMsg(`Your message has been delivered directly to ${PROFILE.email}.`);
      } else {
        setStatus('fallback');
        setFeedbackMsg(
          result.message ||
            'Could not complete instant relay — use the pre-filled Gmail/Mail button below so your message is never lost.'
        );
      }
    } catch {
      setStatus('fallback');
      setFeedbackMsg(
        'Network blocked instant relay — send your drafted message directly via Gmail or your Mail app below:'
      );
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setFeedbackMsg('');
  };

  return (
    <footer
      id="contact"
      className="border-t border-slate-200 bg-[#FAFAF8] pt-16 pb-10 dark:border-slate-800 dark:bg-[#090D16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
              {/* Left Column: CTA + Quick Action Stack */}
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                    <span>{PROFILE.statusPill}</span>
                  </div>

                  <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                    Let&rsquo;s build resilient, intelligent software together.
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                    Send a message straight to my inbox using the quick form, or reach me directly
                    via email, phone, or my resume below.
                  </p>
                </div>

                {/* Quick Contact Controls */}
                <div className="mt-7 space-y-3">
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs font-semibold text-slate-800 transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
                      <span>{PROFILE.email}</span>
                    </span>
                    {emailCopied ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] text-emerald-700 dark:text-emerald-400">
                        <span>Copied</span>
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-200/70 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </span>
                    )}
                  </button>

                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={PROFILE.phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-blue-500/50 dark:hover:text-white"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="truncate">{PROFILE.phone}</span>
                    </a>

                    <a
                      href={assetUrl(PROFILE.resumePdfUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs font-semibold text-slate-800 transition-colors hover:border-blue-500/50 hover:text-[#2563EB] dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:border-blue-500/50 dark:hover:text-[#38BDF8]"
                    >
                      <FileDown className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
                      <span>Resume PDF</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Direct Message Form (Web3Forms + Pre-filled Fallback) */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#38BDF8]">
                    Direct Message
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    To: {PROFILE.email}
                  </span>
                </div>

                {status === 'success' ? (
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                      Message Sent!
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {feedbackMsg}
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 font-mono text-xs font-semibold text-slate-800 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    {/* Honeypot Anti-Spam */}
                    <input
                      type="checkbox"
                      name="botcheck"
                      checked={botcheck}
                      onChange={(e) => setBotcheck(e.target.checked)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Recruiter / Founder"
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#38BDF8] dark:focus:ring-[#38BDF8]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#38BDF8] dark:focus:ring-[#38BDF8]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share role details, interview availability, or project idea..."
                        className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#38BDF8] dark:focus:ring-[#38BDF8]/20"
                      />
                    </div>

                    {status === 'fallback' && feedbackMsg && (
                      <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-slate-700 dark:text-slate-200">
                        <p>{feedbackMsg}</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <a
                            href={buildGmailComposeHref()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-md bg-[#2563EB] px-2.5 py-1 font-mono text-[11px] font-semibold text-white hover:bg-[#1D4ED8] dark:bg-[#38BDF8] dark:text-[#090D16]"
                          >
                            <span>Send via Gmail</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-800 hover:border-[#2563EB] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                          >
                            <span>Open Mail App</span>
                            <Mail className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-70 dark:bg-[#38BDF8] dark:text-[#090D16] dark:hover:opacity-90"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending directly...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Send Direct Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Copyright, Build Telemetry & Navigation Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-sm text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <p>&copy; {new Date().getFullYear()} Bathakari Vishnu. All rights reserved.</p>
            <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
              SYS v{__APP_VERSION__} · BUILT {__BUILD_DATE__} · REV {__GIT_COMMIT__}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.links.codechef}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              <Code2 className="h-4 w-4" />
              <span>CodeChef</span>
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold text-slate-600 transition-colors hover:text-[#2563EB] dark:text-slate-300 dark:hover:text-[#38BDF8]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
