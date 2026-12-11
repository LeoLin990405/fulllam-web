import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Inbox,
  Mail,
  MapPin,
  Phone,
  Send,
  Trash2,
} from 'lucide-react';
import { EditableText } from '../../components/common/EditableText';
import { SectionShell } from '../../components/common/SectionShell';
import { useSiteData } from '../../store/SiteDataContext';
import type { ContactData } from '../../types/siteData';

interface InquiryFormState {
  name: string;
  email: string;
  company: string;
  scenario: string;
  message: string;
}

interface SubmittedInquiry extends InquiryFormState {
  id: string;
  submittedAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatPlaceholder(text: string): string {
  return text.replace(/\.\.\./g, '…');
}

export function ContactSection() {
  const { data, locale, messages, updateData, showToast } = useSiteData();
  const contact = data.contact;
  const contactMsgs = messages.contact;

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);

  const [form, setForm] = useState<InquiryFormState>(() => ({
    name: '',
    email: '',
    company: '',
    scenario: contactMsgs.scenarioOptions[0] ?? '',
    message: '',
  }));
  const [scenarioChanged, setScenarioChanged] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormState, string>>>({});
  const [submissions, setSubmissions] = useState<SubmittedInquiry[]>([]);

  // Reset form.scenario to the active locale's first option when locale changes
  // if not manually changed or if the previous value is not in the new options list
  useEffect(() => {
    const firstOption = contactMsgs.scenarioOptions[0] ?? '';
    setForm((prev) => {
      if (!scenarioChanged || !contactMsgs.scenarioOptions.includes(prev.scenario)) {
        return { ...prev, scenario: firstOption };
      }
      return prev;
    });
    setErrors({});
  }, [locale, contactMsgs.scenarioOptions, scenarioChanged]);

  const updateContact = <K extends keyof ContactData>(
    field: K,
    value: ContactData[K]
  ) => {
    updateData((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        [field]: value,
      },
    }));
  };

  const handleFieldChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof InquiryFormState;
    if (key === 'scenario') {
      setScenarioChanged(true);
    }
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: Partial<Record<keyof InquiryFormState, string>> = {};
    if (!form.name.trim()) {
      nextErrors.name = contactMsgs.errName;
    }
    if (!form.email.trim()) {
      nextErrors.email = contactMsgs.errEmailRequired;
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = contactMsgs.errEmailInvalid;
    }
    if (!form.message.trim()) {
      nextErrors.message = contactMsgs.errMessage;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else if (nextErrors.email) {
        emailInputRef.current?.focus();
      } else if (nextErrors.message) {
        messageInputRef.current?.focus();
      }
      showToast(contactMsgs.toastIncomplete);
      return;
    }

    const entry: SubmittedInquiry = {
      id: `inq-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      scenario: form.scenario || contactMsgs.scenarioOptions[0] || '',
      message: form.message.trim(),
      submittedAt: new Date().toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    };

    setSubmissions((prev) => [entry, ...prev]);
    setForm({
      name: '',
      email: '',
      company: '',
      scenario: contactMsgs.scenarioOptions[0] ?? '',
      message: '',
    });
    setScenarioChanged(false);
    setErrors({});
    showToast(contactMsgs.toastSuccessTemplate.replace('{name}', entry.name));
  };

  const contactCards = [
    {
      key: 'email' as const,
      label: contactMsgs.emailLabel,
      value: contact.email,
      icon: Mail,
    },
    {
      key: 'phone' as const,
      label: contactMsgs.phoneLabel,
      value: contact.phone,
      icon: Phone,
    },
    {
      key: 'address' as const,
      label: contactMsgs.addressLabel,
      value: contact.address,
      icon: MapPin,
    },
    {
      key: 'workingHours' as const,
      label: contactMsgs.hoursLabel,
      value: contact.workingHours,
      icon: Clock,
    },
  ];

  return (
    <SectionShell
      id="contact"
      surface="silica"
      indexLabel="06"
      tag={contact.sectionTag || contactMsgs.sectionTag}
      title={contact.title || contactMsgs.sectionTitle}
      subtitle={contact.description || contactMsgs.sectionSubtitle}
      onTagChange={(val) => updateContact('sectionTag', val)}
      onTitleChange={(val) => updateContact('title', val)}
      onSubtitleChange={(val) => updateContact('description', val)}
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Clean #ffffff Hairline Info Spec List */}
        <div className="space-y-4 lg:col-span-5">
          <div className="divide-y divide-[#dce0d9] overflow-hidden rounded-xl border border-[#dce0d9] bg-white">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.key} className="flex items-start gap-4 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#0e7490]/20 bg-[#0e7490]/[0.07] text-[#0e7490]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#4a5260]">
                      {card.label}
                    </p>
                    <div className="mt-1 text-sm font-semibold text-[#0b0f17] sm:text-base">
                      <EditableText
                        as="p"
                        value={card.value}
                        onChange={(val) => updateContact(card.key, val)}
                        className="break-words"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-[#dce0d9] bg-white p-5">
            <h3 className="font-display text-sm font-bold text-[#0b0f17]">
              {contactMsgs.sectionTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4a5260] sm:text-sm">
              {contactMsgs.sectionSubtitle}
            </p>
          </div>
        </div>

        {/* Right: Crown-Glass Inquiry Form + Recent Submissions */}
        <div className="space-y-6 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-[#dce0d9] bg-white p-6 sm:p-8"
          >
            <div className="mb-6 border-b border-[#e2e5df] pb-4">
              <h3 className="font-display text-lg font-bold text-[#0b0f17]">
                {contactMsgs.formTitle}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-[#0b0f17]"
                >
                  {contactMsgs.nameLabel}
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  value={form.name}
                  onChange={handleFieldChange}
                  placeholder={formatPlaceholder(contactMsgs.namePlaceholder)}
                  className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0b0f17] transition-colors placeholder:text-[#4a5260]/60 focus-visible:ring-2 ${
                    errors.name
                      ? 'border-red-500 focus:border-red-500 focus-visible:ring-red-500/25'
                      : 'border-[#dce0d9] focus:border-[#0e7490] focus-visible:ring-[#0e7490]/25'
                  }`}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1 text-xs text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-[#0b0f17]"
                >
                  {contactMsgs.emailFieldLabel}
                </label>
                <input
                  ref={emailInputRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  value={form.email}
                  onChange={handleFieldChange}
                  placeholder={formatPlaceholder(contactMsgs.emailPlaceholder)}
                  className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0b0f17] transition-colors placeholder:text-[#4a5260]/60 focus-visible:ring-2 ${
                    errors.email
                      ? 'border-red-500 focus:border-red-500 focus-visible:ring-red-500/25'
                      : 'border-[#dce0d9] focus:border-[#0e7490] focus-visible:ring-[#0e7490]/25'
                  }`}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1 text-xs text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="mb-1.5 block text-xs font-semibold text-[#0b0f17]"
                >
                  {contactMsgs.companyLabel}
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={handleFieldChange}
                  placeholder={formatPlaceholder(contactMsgs.companyPlaceholder)}
                  className="w-full rounded-lg border border-[#dce0d9] bg-white px-3.5 py-2.5 text-sm text-[#0b0f17] transition-colors placeholder:text-[#4a5260]/60 focus:border-[#0e7490] focus-visible:ring-2 focus-visible:ring-[#0e7490]/25"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-scenario"
                  className="mb-1.5 block text-xs font-semibold text-[#0b0f17]"
                >
                  {contactMsgs.scenarioLabel}
                </label>
                <select
                  id="contact-scenario"
                  name="scenario"
                  value={form.scenario}
                  onChange={handleFieldChange}
                  className="w-full rounded-lg border border-[#dce0d9] bg-white px-3.5 py-2.5 text-sm text-[#0b0f17] transition-colors focus:border-[#0e7490] focus-visible:ring-2 focus-visible:ring-[#0e7490]/25"
                >
                  {contactMsgs.scenarioOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-[#0b0f17]"
              >
                {contactMsgs.messageLabel}
              </label>
              <textarea
                ref={messageInputRef}
                id="contact-message"
                name="message"
                rows={4}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                value={form.message}
                onChange={handleFieldChange}
                placeholder={formatPlaceholder(contactMsgs.messagePlaceholder)}
                className={`w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0b0f17] transition-colors placeholder:text-[#4a5260]/60 focus-visible:ring-2 ${
                  errors.message
                    ? 'border-red-500 focus:border-red-500 focus-visible:ring-red-500/25'
                    : 'border-[#dce0d9] focus:border-[#0e7490] focus-visible:ring-[#0e7490]/25'
                }`}
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1 text-xs text-red-600">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="submit"
                className="btn-tactile inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0b0f17] px-5 py-2.5 text-sm font-semibold text-[#f4f6f9] transition-colors hover:bg-[#111622] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{contactMsgs.submitBtn}</span>
              </button>
            </div>
          </form>

          {/* Local Demo Submission Log */}
          <div className="rounded-xl border border-[#dce0d9] bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold text-[#0b0f17]">
                <CheckCircle2 className="h-4 w-4 text-[#0e7490]" aria-hidden="true" />
                <span>{contactMsgs.recordsTitle}</span>
                <span className="rounded-md border border-[#dce0d9] bg-[#f4f5f2] px-2 py-0.5 font-mono text-[11px] font-medium text-[#4a5260] tabular-nums">
                  {submissions.length}
                </span>
              </h4>
              {submissions.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSubmissions([])}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs text-[#4a5260] transition-colors hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{contactMsgs.clearRecordsBtn}</span>
                </button>
              )}
            </div>

            {submissions.length === 0 ? (
              <div className="flex items-start gap-3 rounded-lg border border-dashed border-[#dce0d9] bg-[#f4f5f2]/70 px-4 py-4">
                <Inbox className="mt-0.5 h-4 w-4 shrink-0 text-[#0e7490]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-[#4a5260]">{contactMsgs.recordsEmpty}</p>
              </div>
            ) : (
              <ul className="space-y-2.5">
                {submissions.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-lg border border-[#dce0d9] bg-[#f4f5f2]/65 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-[#0b0f17]">
                          {item.name}
                        </span>
                        {item.company && (
                          <span className="text-xs text-[#4a5260]">
                            ({item.company})
                          </span>
                        )}
                        <span className="rounded-md border border-[#0e7490]/25 bg-[#0e7490]/[0.07] px-2 py-0.5 text-[11px] font-medium text-[#0e7490]">
                          {item.scenario}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-[#4a5260] tabular-nums">
                        {item.submittedAt}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4a5260]">
                      {item.message}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#4a5260]">
                      {item.email}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
