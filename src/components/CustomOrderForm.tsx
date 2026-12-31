import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import {
  CUSTOM_CAKE_FLAVORS,
  CUSTOM_CAKE_SIZES,
  STORE_INFO,
} from '../data/menu';
import type { CustomOrderInquiry } from '../types';

interface FormErrors {
  customerName?: string;
  contact?: string;
  eventDate?: string;
  flavor?: string;
  size?: string;
  message?: string;
}

const DIETARY_OPTIONS = ['Classic', 'Eggless', 'Gluten-Free'];

function getMinDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function CustomOrderForm() {
  const minDate = useMemo(() => getMinDateString(), []);

  const [customerName, setCustomerName] = useState('');
  const [contact, setContact] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [flavor, setFlavor] = useState(CUSTOM_CAKE_FLAVORS[0]);
  const [size, setSize] = useState(CUSTOM_CAKE_SIZES[0].label);
  const [dietary, setDietary] = useState('Classic');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<CustomOrderInquiry | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      next.customerName = 'Please enter your name.';
    }
    if (!contact.trim() || contact.trim().length < 5) {
      next.contact = 'Please provide a phone number or email address.';
    }
    if (!eventDate) {
      next.eventDate = 'Please select a preferred event date.';
    } else if (eventDate < minDate) {
      next.eventDate = 'Custom cakes require at least 48 hours notice.';
    }
    if (!flavor) {
      next.flavor = 'Please choose a flavor profile.';
    }
    if (!size) {
      next.size = 'Please select a cake size.';
    }
    if (message.trim().length > 280) {
      next.message = 'Please keep the inscription or note under 280 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const ref = `CK-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmitted({
      reference: ref,
      customerName: customerName.trim(),
      contact: contact.trim(),
      eventDate,
      flavor,
      size,
      dietary,
      message: message.trim(),
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setCustomerName('');
    setContact('');
    setEventDate('');
    setFlavor(CUSTOM_CAKE_FLAVORS[0]);
    setSize(CUSTOM_CAKE_SIZES[0].label);
    setDietary('Classic');
    setMessage('');
    setErrors({});
  };

  const whatsappInquiryHref = useMemo(() => {
    if (!submitted) return '#';
    const text = [
      `Hello Velvet Crumb, I submitted a custom cake inquiry (${submitted.reference}):`,
      `• Name: ${submitted.customerName}`,
      `• Contact: ${submitted.contact}`,
      `• Event Date: ${submitted.eventDate}`,
      `• Flavor: ${submitted.flavor}`,
      `• Size: ${submitted.size}`,
      `• Preference: ${submitted.dietary}`,
      ...(submitted.message ? [`• Inscription / Note: ${submitted.message}`] : []),
    ].join('\n');
    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [submitted]);

  return (
    <section
      id="custom-orders"
      className="bg-[#F3EDE3]/65"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Guide Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#7D5D20] mb-3">
              Bespoke Cakes
            </p>
            <h2 className="font-serif text-[32px] md:text-[42px] font-semibold tracking-[-0.01em] leading-[1.1] text-[#2C1E18] mb-5">
              Custom cakes for quiet &amp; grand celebrations
            </h2>
            <p className="text-[15px] leading-[1.68] text-[#544038] mb-10 max-w-md">
              From intimate birthday dinners to tiered wedding centerpieces, every custom cake is finished in minimalist buttercream or satin ganache with optional gold-leaf accents and handwritten chocolate plaques.
            </p>

            {/* Clean sizing guide table */}
            <div className="border-t border-[#2C1E18]/15 pt-5">
              <h3 className="text-xs font-semibold tracking-[0.1em] text-[#2C1E18] mb-4">
                Sizing &amp; starting guide
              </h3>
              <ul className="divide-y divide-[#2C1E18]/10 text-sm">
                {CUSTOM_CAKE_SIZES.map((entry) => (
                  <li
                    key={entry.label}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <span className="text-[#544038]">{entry.label}</span>
                    <span className="font-medium text-[#2C1E18] tabular-nums whitespace-nowrap shrink-0">
                      {entry.priceHint}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#6F5B52] mt-4">
                Minimum 48 hours notice for single-tier cakes. Two weeks recommended for tiered events.
              </p>
            </div>
          </div>

          {/* Minimal Inquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAF7F2] border border-[#2C1E18]/12 rounded-sm p-7 md:p-10">
              {submitted ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="flex items-center gap-2.5 text-[#7D5D20] mb-3">
                    <CheckCircle2 className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-[0.12em]">
                      Inquiry Received · {submitted.reference}
                    </span>
                  </div>

                  <h3 className="font-serif text-[32px] font-semibold text-[#2C1E18] leading-tight mb-3">
                    Thank you, {submitted.customerName}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#544038] mb-7 max-w-lg">
                    Our pastry chef will review availability for{' '}
                    <span className="font-medium text-[#2C1E18] tabular-nums">
                      {submitted.eventDate}
                    </span>{' '}
                    and reach out to <span className="font-medium text-[#2C1E18]">{submitted.contact}</span> within one business day with a final quote.
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#2C1E18]/10 text-sm mb-7">
                    <div>
                      <dt className="text-xs text-[#6F5B52] mb-0.5">Flavor</dt>
                      <dd className="font-medium text-[#2C1E18]">{submitted.flavor}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6F5B52] mb-0.5">Size</dt>
                      <dd className="font-medium text-[#2C1E18]">{submitted.size}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6F5B52] mb-0.5">Dietary preference</dt>
                      <dd className="font-medium text-[#2C1E18]">{submitted.dietary}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6F5B52] mb-0.5">Inscription / Note</dt>
                      <dd className="font-medium text-[#2C1E18]">
                        {submitted.message || 'None provided'}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappInquiryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-sm bg-[#2C1E18] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2C24] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-sm border border-[#2C1E18]/25 text-sm font-medium text-[#2C1E18] hover:border-[#C5A059] transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="custom-name"
                        className="block text-xs font-medium text-[#544038] mb-2"
                      >
                        Full name
                      </label>
                      <input
                        id="custom-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName) {
                            setErrors((prev) => ({ ...prev, customerName: undefined }));
                          }
                        }}
                        placeholder="Hannah Laurent"
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={errors.customerName ? 'err-name' : undefined}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white rounded-sm border text-[#2C1E18] placeholder:text-[#6F5B52]/60 ${
                          errors.customerName ? 'border-[#9B2C2C]' : 'border-[#2C1E18]/18'
                        }`}
                      />
                      {errors.customerName && (
                        <p id="err-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.customerName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="custom-contact"
                        className="block text-xs font-medium text-[#544038] mb-2"
                      >
                        Phone or email
                      </label>
                      <input
                        id="custom-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          if (errors.contact) {
                            setErrors((prev) => ({ ...prev, contact: undefined }));
                          }
                        }}
                        placeholder="hannah@example.com"
                        aria-invalid={Boolean(errors.contact)}
                        aria-describedby={errors.contact ? 'err-contact' : undefined}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white rounded-sm border text-[#2C1E18] placeholder:text-[#6F5B52]/60 ${
                          errors.contact ? 'border-[#9B2C2C]' : 'border-[#2C1E18]/18'
                        }`}
                      />
                      {errors.contact && (
                        <p id="err-contact" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.contact}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="custom-date"
                        className="block text-xs font-medium text-[#544038] mb-2"
                      >
                        Event date
                      </label>
                      <input
                        id="custom-date"
                        type="date"
                        min={minDate}
                        value={eventDate}
                        onChange={(e) => {
                          setEventDate(e.target.value);
                          if (errors.eventDate) {
                            setErrors((prev) => ({ ...prev, eventDate: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.eventDate)}
                        aria-describedby={errors.eventDate ? 'err-date' : undefined}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white rounded-sm border text-[#2C1E18] tabular-nums ${
                          errors.eventDate ? 'border-[#9B2C2C]' : 'border-[#2C1E18]/18'
                        }`}
                      />
                      {errors.eventDate && (
                        <p id="err-date" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.eventDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="custom-flavor"
                        className="block text-xs font-medium text-[#544038] mb-2"
                      >
                        Flavor
                      </label>
                      <select
                        id="custom-flavor"
                        value={flavor}
                        onChange={(e) => setFlavor(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-[#2C1E18]/18 rounded-sm text-[#2C1E18]"
                      >
                        {CUSTOM_CAKE_FLAVORS.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="custom-size"
                        className="block text-xs font-medium text-[#544038] mb-2"
                      >
                        Cake size
                      </label>
                      <select
                        id="custom-size"
                        value={size}
                        onChange={(e) => setSize(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-white border border-[#2C1E18]/18 rounded-sm text-[#2C1E18]"
                      >
                        {CUSTOM_CAKE_SIZES.map((s) => (
                          <option key={s.label} value={s.label}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[#544038] mb-2">
                        Dietary preference
                      </span>
                      <div className="grid grid-cols-3 gap-1 p-1 min-h-[44px] rounded-sm bg-[#F3EDE3] border border-[#2C1E18]/8 items-center">
                        {DIETARY_OPTIONS.map((option) => {
                          const active = dietary === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setDietary(option)}
                              aria-pressed={active}
                              className={`py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#FAF7F2] text-[#2C1E18] shadow-xs'
                                  : 'text-[#6F5B52] hover:text-[#2C1E18]'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="custom-message"
                        className="text-xs font-medium text-[#544038]"
                      >
                        Inscription or design notes
                      </label>
                      <span className="text-xs text-[#6F5B52] tabular-nums">
                        {message.length}/280
                      </span>
                    </div>
                    <textarea
                      id="custom-message"
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="e.g., 'Happy 30th Maya' in dark chocolate script, minimal ivory finish with fresh figs."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'err-message' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-sm border text-[#2C1E18] placeholder:text-[#6F5B52]/60 resize-none ${
                        errors.message ? 'border-[#9B2C2C]' : 'border-[#2C1E18]/18'
                      }`}
                    />
                    {errors.message && (
                      <p id="err-message" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#6F5B52]">
                      No payment required today. We confirm availability first.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-8 py-3.5 min-h-[46px] rounded-sm bg-[#2C1E18] text-[#FAF7F2] text-sm font-medium hover:bg-[#3F2C24] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Request Quote
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
