import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_EMAIL } from '../data/portfolio';

interface ContactCardProps {
  onBookCall: () => void;
}

export function ContactCard({ onBookCall }: ContactCardProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`
  )}`;

  return (
    <article
      id="contact"
      className="md:col-span-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 md:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] grid grid-cols-1 md:grid-cols-5 gap-6 items-start"
    >
      <div className="md:col-span-2 flex flex-col justify-between gap-5 h-full">
        <div className="flex flex-col gap-3">
          <header>
            <span className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1">
              <span className="font-label text-label-sm text-light-on-surface">
                {t('Kontak', 'Contact')}
              </span>
            </span>
          </header>

          <div className="flex flex-col gap-1.5">
            <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
              {t(
                'Mari bangun sesuatu yang hebat bersama.',
                'Let’s build something great together.'
              )}
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              {t(
                'Punya proyek, peluang kerja, atau sekadar ingin menyapa? Hubungi langsung atau kirim pesan singkat.',
                'Have a project in mind, a role to discuss, or just want to say hello? Reach out directly or send a quick message.'
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 pt-2 border-t border-light-outline-variant">
          <div className="flex items-center justify-between gap-2 rounded-md bg-light-surface-container-low border border-light-outline-variant px-3 py-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-body text-body-sm text-light-on-surface hover:text-brand-orange transition-colors duration-state-change truncate"
            >
              {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={t('Salin alamat email', 'Copy email address')}
              className="inline-flex items-center gap-1 rounded-sm px-2 py-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer shrink-0"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? t('Tersalin', 'Copied') : t('Salin', 'Copy')}</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-mono-xs text-light-on-surface-variant">
              Kendari, Sulawesi Tenggara
            </span>
            <button
              type="button"
              onClick={onBookCall}
              className="inline-flex items-center gap-1 font-label text-label-md text-brand-orange hover:underline underline-offset-4 cursor-pointer"
            >
              <span>{t('Hubungi Saya!', 'Hit Me Up!')}</span>
              <ArrowUpRight className="w-[15px] h-[15px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="md:col-span-3">
        {submitted ? (
          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-status-available-glow text-status-available"
                aria-hidden="true"
              >
                <Check className="w-[15px] h-[15px]" aria-hidden="true" />
              </span>
              <h4 className="font-title text-title-sm text-light-on-surface">
                {t('Pesan siap dikirim', 'Message ready to send')}
              </h4>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {t(
                `Terima kasih, ${name}. Klik tombol di bawah untuk membuka draf di aplikasi email Anda ke ${CONTACT_EMAIL}, atau ubah pesan Anda.`,
                `Thanks, ${name}. Click below to open your draft in your email app addressed to ${CONTACT_EMAIL}, or edit your message.`
              )}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-5 py-2 font-label text-label-md hover:bg-light-secondary transition-colors duration-state-change"
              >
                {t('Buka Aplikasi Email', 'Open in Email App')}
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="inline-flex items-center justify-center rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface px-4 py-2 font-label text-label-md hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
              >
                {t('Kirim pesan lain', 'Send another')}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {t('Nama', 'Name')}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('Nama Anda', 'Your name')}
                  className="w-full rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-2 font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-muted focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary transition-colors duration-state-change"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('anda@contoh.com', 'you@example.com')}
                  className="w-full rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-2 font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-muted focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary transition-colors duration-state-change"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {t('Pesan', 'Message')}
              </span>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t(
                  'Ceritakan tentang proyek atau ide Anda...',
                  'Tell me about your project or idea...'
                )}
                className="w-full rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-2 font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-muted focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary transition-colors duration-state-change resize-none"
              />
            </label>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-6 py-2.5 font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.98] cursor-pointer"
              >
                {t('Kirim pesan', 'Send message')}
              </button>
            </div>
          </form>
        )}
      </div>
    </article>
  );
}
