import { useEffect, useId, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, Mail, X } from 'lucide-react';
import { COUNTRY_CODES } from '../data/countryCodes';

const SUBJECT_SUGGESTIONS = [
  'Export Inquiry — GI-Origin Foxnuts (Makhana)',
  'Export Inquiry — Single-Origin Spices',
  'Export Inquiry — Fresh Fruits & Vegetables',
  'Export Inquiry — Cotton Textiles & Silk',
  'Export Inquiry — Industrial Thermal Coal',
  'Processing, Grading & Private Label (OEM)',
  'Trade Brokerage & Logistics Partnership',
];

const INITIAL_FIELDS = {
  name: '',
  company: '',
  email: '',
  countryCode: '+91',
  phone: '',
  subject: '',
  requirement: '',
};

const FIELD_CLASSES =
  'w-full min-h-[42px] rounded-[10px] border border-white/75 bg-white/80 px-3.5 py-2 text-[15px] text-[#0F172A] placeholder:text-slate-500/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none backdrop-blur-sm transition-colors duration-150 focus-visible:border-[#0B57D0] focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-[#0B57D0]/25';

export default function ContactModal({ isOpen, initialSubject = '', onClose }) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const phoneMenuRef = useRef(null);
  const phoneInputRef = useRef(null);
  const titleId = useId();
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [codeMenuOpen, setCodeMenuOpen] = useState(false);
  const [codeQuery, setCodeQuery] = useState('');

  const filteredCountryCodes = codeQuery.trim()
    ? COUNTRY_CODES.filter((c) =>
        c.label.toLowerCase().includes(codeQuery.trim().toLowerCase())
      )
    : COUNTRY_CODES;

  // Sync React open prop with native top-layer showModal() / close()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setSubmittedPayload(null);
      setFields((prev) => ({
        ...prev,
        subject: initialSubject || '',
      }));
      dialog.showModal();
      window.requestAnimationFrame(() => {
        formRef.current?.querySelector('input')?.focus({ preventScroll: true });
      });
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen, initialSubject]);

  // Safari fallback for light-dismiss when clicking the backdrop (where closedby="any" is unsupported)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleDialogClose = () => {
    setCodeMenuOpen(false);
    setCodeQuery('');
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose?.();
  };

  // Keep Esc closing only the country-code menu when it is open
  const handleDialogCancel = (event) => {
    if (codeMenuOpen) {
      event.preventDefault();
      setCodeMenuOpen(false);
    }
  };

  // Close country-code menu when clicking elsewhere inside the dialog
  useEffect(() => {
    if (!codeMenuOpen) return undefined;
    const onPointerDown = (event) => {
      if (phoneMenuRef.current && !phoneMenuRef.current.contains(event.target)) {
        setCodeMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [codeMenuOpen]);

  const syncControlError = (control) => {
    if (!control?.name) return;
    if (control.validity.valid) {
      control.classList.remove('user-invalid-fallback');
      control.setAttribute('aria-invalid', 'false');
      setFieldErrors((prev) => {
        if (!prev[control.name]) return prev;
        const next = { ...prev };
        delete next[control.name];
        return next;
      });
    } else {
      control.classList.add('user-invalid-fallback');
      control.setAttribute('aria-invalid', 'true');
      let msg = 'This field is required.';
      if (control.type === 'email' && control.value) {
        msg = 'Please enter a valid email address.';
      }
      setFieldErrors((prev) => ({ ...prev, [control.name]: msg }));
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (event.target.getAttribute('aria-invalid') === 'true') {
      syncControlError(event.target);
    }
  };

  const handleBlur = (event) => {
    const control = event.target;
    if (
      control.value.trim().length > 0 ||
      control.getAttribute('aria-invalid') === 'true'
    ) {
      syncControlError(control);
    }
  };

  const buildMailtoHref = (data) => {
    const formattedPhone = data.phone.trim()
      ? `${data.countryCode} ${data.phone.trim()}`
      : 'Not provided';
    const body = [
      `Name: ${data.name}`,
      `Company: ${data.company}`,
      `Email: ${data.email}`,
      `Phone: ${formattedPhone}`,
      '',
      'Requirement:',
      data.requirement,
    ].join('\n');

    return `mailto:founders@setuvane.com,info@setuvane.com?subject=${encodeURIComponent(
      data.subject.trim()
        ? `${data.subject.trim()} — ${data.company || data.name}`
        : `[Quote Request] ${data.company || data.name}`
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const controls = Array.from(form.querySelectorAll('input, textarea'));
    let firstInvalid = null;

    controls.forEach((ctrl) => {
      syncControlError(ctrl);
      if (!ctrl.validity.valid && !firstInvalid) {
        firstInvalid = ctrl;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: true });
      return;
    }

    const payload = { ...fields };
    setSubmittedPayload(payload);
    window.location.href = buildMailtoHref(payload);
  };

  const handleResetToForm = () => {
    setSubmittedPayload(null);
    setFields(INITIAL_FIELDS);
    setFieldErrors({});
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onClose={handleDialogClose}
      onCancel={handleDialogCancel}
      className="contact-requirements-dialog no-scrollbar fixed inset-0 m-auto max-h-[95svh] w-[calc(100vw-2rem)] max-w-[580px] overflow-y-auto rounded-[24px] border border-white/65 bg-transparent p-6 text-[#0F172A] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_28px_80px_rgba(11,31,58,0.28)] backdrop-blur-2xl backdrop-saturate-150 sm:px-8 sm:py-7"
      style={{
        backgroundImage:
          'linear-gradient(135deg, rgba(255,255,255,0.56) 0%, rgba(230,240,255,0.44) 55%, rgba(212,229,255,0.52) 100%)',
      }}
    >
      {/* Subtle Top-Right Close Button */}
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        aria-label="Close quote request dialog"
        className="absolute right-5 top-5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors duration-150 hover:bg-white/60 hover:text-[#0B1F3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
      </button>

      {/* Editorial Header */}
      <div className="pr-8">
        <h1
          id={titleId}
          className="font-sans text-[1.65rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0F172A] sm:text-[1.95rem]"
        >
          Connect with us
        </h1>
        <p className="mt-1.5 font-sans text-[0.92rem] font-normal leading-snug text-[#334155] sm:text-[0.96rem]">
          Have a question or requirement? Send it our way and our team will be glad to assist you.
        </p>
      </div>

      {submittedPayload ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl border border-white/60 bg-white/75 p-6 text-center shadow-sm"
        >
          <CheckCircle2
            className="mx-auto h-11 w-11 text-[#991B2B]"
            aria-hidden="true"
          />
          <h2 className="mt-3 font-sans text-xl font-bold text-[#0F172A]">
            Quote Request Ready
          </h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-[#334155]">
            Your email app should open with your enquiry addressed to{' '}
            <a
              href="mailto:founders@setuvane.com"
              className="font-semibold text-[#0F172A] underline decoration-[#991B2B]/55 underline-offset-2 transition-colors duration-150 hover:text-[#991B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A]/40"
            >
              founders@setuvane.com
            </a>{' '}
            and{' '}
            <a
              href="mailto:info@setuvane.com"
              className="font-semibold text-[#0F172A] underline decoration-[#991B2B]/55 underline-offset-2 transition-colors duration-150 hover:text-[#991B2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F172A]/40"
            >
              info@setuvane.com
            </a>
            .
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildMailtoHref(submittedPayload)}
              className="inline-flex items-center gap-2 rounded-full bg-[#991B2B] px-6 py-2.5 font-sans text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#7D1522]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Open Email App</span>
            </a>
            <button
              type="button"
              onClick={handleResetToForm}
              className="cursor-pointer rounded-full border border-slate-300 bg-white px-5 py-2.5 font-sans text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-slate-50"
            >
              New Request
            </button>
          </div>
        </div>
      ) : (
        <form
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          className="mt-4 space-y-3"
        >
          {/* Row 1: Name & Company */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="quote-name"
                className="mb-1.5 block font-sans text-[13.5px] font-semibold text-[#0F172A]"
              >
                Name
              </label>
              <input
                id="quote-name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                autoComplete="name"
                enterKeyHint="next"
                value={fields.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={fieldErrors.name ? 'true' : 'false'}
                aria-describedby={
                  fieldErrors.name ? 'quote-name-err' : undefined
                }
                className={FIELD_CLASSES}
              />
              {fieldErrors.name && (
                <p
                  id="quote-name-err"
                  className="mt-1 text-xs font-medium text-[#B91C1C]"
                >
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-company"
                className="mb-1.5 block font-sans text-[13.5px] font-semibold text-[#0F172A]"
              >
                Company
              </label>
              <input
                id="quote-company"
                name="company"
                type="text"
                required
                placeholder="Company name"
                autoComplete="organization"
                enterKeyHint="next"
                value={fields.company}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={fieldErrors.company ? 'true' : 'false'}
                aria-describedby={
                  fieldErrors.company ? 'quote-company-err' : undefined
                }
                className={FIELD_CLASSES}
              />
              {fieldErrors.company && (
                <p
                  id="quote-company-err"
                  className="mt-1 text-xs font-medium text-[#B91C1C]"
                >
                  {fieldErrors.company}
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Email & Phone (optional) */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="quote-email"
                className="mb-1.5 block font-sans text-[13.5px] font-semibold text-[#0F172A]"
              >
                Email
              </label>
              <input
                id="quote-email"
                name="email"
                type="email"
                required
                placeholder="Your email address"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={fields.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={fieldErrors.email ? 'true' : 'false'}
                aria-describedby={
                  fieldErrors.email ? 'quote-email-err' : undefined
                }
                className={FIELD_CLASSES}
              />
              {fieldErrors.email && (
                <p
                  id="quote-email-err"
                  className="mt-1 text-xs font-medium text-[#B91C1C]"
                >
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div ref={phoneMenuRef} className="relative">
              <label
                htmlFor="quote-phone"
                className="mb-1.5 block font-sans text-[13.5px] font-semibold text-[#0F172A]"
              >
                Phone{' '}
                <span className="font-normal text-[#64748B]">(optional)</span>
              </label>
              <div className="flex min-h-[42px] items-stretch overflow-hidden rounded-[10px] border border-white/75 bg-white/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] backdrop-blur-sm transition-colors duration-150 focus-within:border-[#0B57D0] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0B57D0]/25">
                <button
                  type="button"
                  onClick={() => {
                    setCodeQuery('');
                    setCodeMenuOpen((prev) => !prev);
                  }}
                  aria-haspopup="listbox"
                  aria-expanded={codeMenuOpen}
                  aria-label={`Country dialing code (${fields.countryCode})`}
                  className="flex shrink-0 cursor-pointer items-center gap-1 border-r border-slate-200/80 px-2.5 font-sans text-[13.5px] font-medium text-[#0F172A] transition-colors hover:bg-slate-100/70 focus-visible:outline-none"
                >
                  <span>{fields.countryCode}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-150 ${
                      codeMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <input
                  ref={phoneInputRef}
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  placeholder="Phone number"
                  autoComplete="tel-national"
                  inputMode="tel"
                  enterKeyHint="next"
                  value={fields.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid="false"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2 text-[15px] text-[#0F172A] placeholder:text-slate-500/80 outline-none"
                />
              </div>

              {codeMenuOpen && (
                <div className="no-scrollbar absolute left-0 top-[calc(100%+6px)] z-40 w-full min-w-[235px] overflow-hidden rounded-xl border border-slate-200 bg-white/95 shadow-[0_16px_40px_rgba(11,31,58,0.22)] backdrop-blur-xl sm:left-auto sm:right-0 sm:w-[250px]">
                  <div className="border-b border-slate-100 p-2">
                    <input
                      type="search"
                      autoFocus
                      aria-label="Search country or dialing code"
                      placeholder="Search country or +code"
                      value={codeQuery}
                      onChange={(e) => setCodeQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          e.stopPropagation();
                          setCodeMenuOpen(false);
                        }
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-sans text-[13px] text-[#0F172A] placeholder:text-slate-400 outline-none focus:border-[#0B57D0] focus:bg-white"
                    />
                  </div>
                  <ul
                    role="listbox"
                    aria-label="Select country dialing code"
                    className="max-h-[168px] overflow-y-auto py-1"
                  >
                    {filteredCountryCodes.length === 0 ? (
                      <li className="px-3 py-2 font-sans text-xs text-slate-500">
                        No matching country found
                      </li>
                    ) : (
                      filteredCountryCodes.map((c) => {
                        const isSelected = fields.countryCode === c.code;
                        return (
                          <li key={c.label}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setFields((prev) => ({
                                  ...prev,
                                  countryCode: c.code,
                                }));
                                setCodeMenuOpen(false);
                                phoneInputRef.current?.focus();
                              }}
                              className={`flex w-full cursor-pointer items-center justify-between px-3 py-1.5 text-left font-sans text-[13px] transition-colors ${
                                isSelected
                                  ? 'bg-[#0B57D0]/10 font-semibold text-[#0B1F3A]'
                                  : 'text-[#1E293B] hover:bg-slate-100'
                              }`}
                            >
                              <span className="truncate">{c.label}</span>
                            </button>
                          </li>
                        );
                      })
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Row 3: Subject (with quick trade suggestions via datalist) */}
          <div>
            <label
              htmlFor="quote-subject"
              className="mb-1.5 block font-sans text-[13.5px] font-semibold text-[#0F172A]"
            >
              Subject
            </label>
            <input
              id="quote-subject"
              name="subject"
              type="text"
              list="quote-subject-suggestions"
              required
              placeholder="Select or enter enquiry subject"
              enterKeyHint="next"
              value={fields.subject}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={fieldErrors.subject ? 'true' : 'false'}
              aria-describedby={
                fieldErrors.subject ? 'quote-subject-err' : undefined
              }
              className={FIELD_CLASSES}
            />
            <datalist id="quote-subject-suggestions">
              {SUBJECT_SUGGESTIONS.map((item) => (
                <option key={item} value={item} />
              ))}
            </datalist>
            {fieldErrors.subject && (
              <p
                id="quote-subject-err"
                className="mt-1 text-xs font-medium text-[#B91C1C]"
              >
                {fieldErrors.subject}
              </p>
            )}
          </div>

          {/* Row 4: Your requirement */}
          <div>
            <label
              htmlFor="quote-requirement"
              className="mb-1.5 block font-sans text-[13.5px] font-semibold text-[#0F172A]"
            >
              Your requirement
            </label>
            <textarea
              id="quote-requirement"
              name="requirement"
              rows={3}
              required
              placeholder="What you need, the quantity and the delivery port"
              value={fields.requirement}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={fieldErrors.requirement ? 'true' : 'false'}
              aria-describedby={
                fieldErrors.requirement ? 'quote-requirement-err' : undefined
              }
              className={`${FIELD_CLASSES} resize-y`}
            />
            {fieldErrors.requirement && (
              <p
                id="quote-requirement-err"
                className="mt-1 text-xs font-medium text-[#B91C1C]"
              >
                {fieldErrors.requirement}
              </p>
            )}
          </div>

          {/* Full-Width Crimson Pill Submit CTA */}
          <div className="pt-1">
            <button
              type="submit"
              className="min-h-[48px] w-full cursor-pointer rounded-full bg-[#991B2B] px-6 py-3 font-sans text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(153,27,43,0.28)] transition-colors duration-150 hover:bg-[#7D1522] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#991B2B] focus-visible:ring-offset-2"
            >
              Send request
            </button>
          </div>

          <p className="text-center font-sans text-[12.5px] text-[#334155]">
            We use your details only to reply to this enquiry.
          </p>
        </form>
      )}
    </dialog>
  );
}
