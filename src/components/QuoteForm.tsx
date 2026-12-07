import React, { useId, useRef, useState } from 'react';
import { ChevronDown, Upload, X } from 'lucide-react';
import { site } from '../data/site';
import { useRouter } from '../lib/router';
import { trackEvent, type CtaLocation } from '../lib/tracking';

interface QuoteFormProps {
  formId: string;
  variant?: 'ticket' | 'standard';
  defaultSurface?: string;
  ctaLocation?: CtaLocation;
  sourcePage?: string;
}

const EXTRA_SURFACE_OPTION = 'Something else';

interface CompressedPhoto {
  name: string;
  dataUrl: string;
}

async function compressImageFile(file: File): Promise<CompressedPhoto> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1024;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve({ name: file.name, dataUrl: canvas.toDataURL('image/jpeg', 0.72) });
        } else {
          resolve({ name: file.name, dataUrl: String(reader.result || '') });
        }
      };
      img.onerror = () => resolve({ name: file.name, dataUrl: '' });
      img.src = String(reader.result || '');
    };
    reader.onerror = () => resolve({ name: file.name, dataUrl: '' });
    reader.readAsDataURL(file);
  });
}

export function QuoteForm({
  formId,
  variant = 'standard',
  defaultSurface,
  ctaLocation = 'form',
  sourcePage,
}: QuoteFormProps) {
  const { navigate, pathname } = useRouter();
  const baseId = useId();

  const surfaceOptions = [...site.services.map((s) => s.chipLabel), EXTRA_SURFACE_OPTION];

  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSurfaces, setSelectedSurfaces] = useState<string[]>(
    defaultSurface ? [defaultSurface] : []
  );
  const [zip, setZip] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [photos, setPhotos] = useState<CompressedPhoto[]>([]);
  const [smsConsent, setSmsConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [detailsOpen, setDetailsOpen] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    surfaces?: string;
    zip?: string;
  }>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const startedRef = useRef(false);
  const lastSubmitAtRef = useRef(0);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const surfaceGroupRef = useRef<HTMLDivElement | null>(null);
  const zipInputRef = useRef<HTMLInputElement | null>(null);

  const markStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent('quote_start', {
        cta_location: ctaLocation,
        form_id: formId,
        service: selectedSurfaces[0],
      });
    }
  };

  const validateField = (field: 'name' | 'phone' | 'surfaces' | 'zip', value?: unknown) => {
    if (field === 'name') {
      const val = String(value ?? name).trim();
      return val.length >= 2 ? '' : 'Enter your name';
    }
    if (field === 'phone') {
      const digits = String(value ?? phone).replace(/\D/g, '');
      return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'))
        ? ''
        : 'Enter a 10-digit mobile number';
    }
    if (field === 'surfaces') {
      const list = Array.isArray(value) ? value : selectedSurfaces;
      return list.length > 0 ? '' : 'Select at least one surface';
    }
    if (field === 'zip') {
      const digits = String(value ?? zip).trim();
      return /^\d{5}$/.test(digits) ? '' : 'Enter a 5-digit ZIP code';
    }
    return '';
  };

  const toggleSurface = (label: string) => {
    markStarted();
    const next = selectedSurfaces.includes(label)
      ? selectedSurfaces.filter((item) => item !== label)
      : [...selectedSurfaces, label];
    setSelectedSurfaces(next);
    if (errors.surfaces) {
      setErrors((prev) => ({ ...prev, surfaces: validateField('surfaces', next) || undefined }));
    }
  };

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    markStarted();
    const files = Array.from(e.target.files || []).slice(0, Math.max(0, 5 - photos.length));
    if (files.length === 0) return;
    const compressed = await Promise.all(files.map(compressImageFile));
    setPhotos((prev) => [...prev, ...compressed].slice(0, 5));
    e.target.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    // Honeypot check
    if (honeypot.trim() !== '') {
      return;
    }

    // Simple client rate limit (3 seconds between submits)
    const now = Date.now();
    if (now - lastSubmitAtRef.current < 3000) {
      return;
    }

    const nameErr = validateField('name');
    const phoneErr = validateField('phone');
    const surfacesErr = validateField('surfaces');
    const zipErr = validateField('zip');

    const nextErrors = {
      name: nameErr || undefined,
      phone: phoneErr || undefined,
      surfaces: surfacesErr || undefined,
      zip: zipErr || undefined,
    };
    setErrors(nextErrors);

    if (nameErr || phoneErr || surfacesErr || zipErr) {
      if (nameErr) nameInputRef.current?.focus();
      else if (phoneErr) phoneInputRef.current?.focus();
      else if (surfacesErr) surfaceGroupRef.current?.querySelector('button')?.focus();
      else if (zipErr) zipInputRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    lastSubmitAtRef.current = now;

    const firstName = name.trim().split(/\s+/)[0] || 'neighbor';
    const acceptedZips = site.business.acceptedZips || [];
    const outOfArea = acceptedZips.length > 0 && !acceptedZips.includes(zip.trim());

    const payload = {
      formId,
      sourcePage: sourcePage || pathname,
      propertyType,
      name: name.trim(),
      phone: phone.trim(),
      surfaces: selectedSurfaces,
      zip: zip.trim(),
      email: email.trim(),
      notes: notes.trim(),
      photoCount: photos.length,
      smsConsent,
      outOfArea,
      submittedAt: new Date().toISOString(),
    };

    try {
      if (site.business.webhookUrl) {
        const res = await fetch(site.business.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error('Request failed');
        }
      }

      try {
        window.sessionStorage.setItem(
          'fc_last_quote',
          JSON.stringify({
            firstName,
            surfaces: selectedSurfaces,
            zip: zip.trim(),
            outOfArea,
            formId,
            sourcePage: sourcePage || pathname,
          })
        );
      } catch {
        // Ignore storage restrictions
      }

      trackEvent('quote_submit', {
        cta_location: ctaLocation,
        form_id: formId,
        service: selectedSurfaces.join(', '),
        source_page: sourcePage || pathname,
      });

      const params = new URLSearchParams({
        form_id: formId,
        source: sourcePage || pathname,
      });
      navigate(`/thank-you/?${params.toString()}`);
    } catch {
      setSubmitError(
        `Something went wrong. Call us at ${site.business.phoneDisplay} or try again.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isTicket = variant === 'ticket';

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white text-[#0E1116] border border-[#D5DCE6] shadow-md overflow-hidden ${
        isTicket ? 'ticket-perforated' : 'rounded-lg'
      }`}
    >
      {/* Subtle yellow top bar */}
      <div className="h-1.5 w-full bg-[#FFC72C]" aria-hidden="true" />

      <div className="p-5 sm:p-6 space-y-4">
        {isTicket && (
          <div className="grid grid-cols-3 gap-2 pb-3 border-b border-dashed border-[#D5DCE6] text-[11px] uppercase tracking-wider text-[#4A5565] font-semibold">
            <div>
              <span className="block text-[10px] text-[#4A5565]">Surface:</span>
              <span className="text-[#0B1F3A] truncate block">
                {selectedSurfaces[0] || 'Select below'}
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-[#4A5565]">Area:</span>
              <span className="text-[#0B1F3A] truncate block">
                {zip.trim() || site.business.city}
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-[#4A5565]">Reply by:</span>
              <span className="text-[#0B1F3A] truncate block">
                {site.business.responseTime}
              </span>
            </div>
          </div>
        )}

        {/* Optional segmented toggle: Residential or commercial */}
        <div role="group" aria-label="Property type" className="grid grid-cols-2 p-1 rounded-lg bg-[#F7F9FC] border border-[#D5DCE6]">
          {(['Residential', 'Commercial'] as const).map((type) => {
            const active = propertyType === type;
            return (
              <button
                key={type}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  markStarted();
                  setPropertyType(type);
                }}
                className={`min-h-[44px] rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B1F3A] text-white shadow-sm'
                    : 'text-[#4A5565] hover:text-[#0E1116]'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        {/* Honeypot anti-spam field */}
        <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
          <label htmlFor={`${baseId}-hp`}>Leave this blank</label>
          <input
            id={`${baseId}-hp`}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* 1. Name */}
        <div>
          <label htmlFor={`${baseId}-name`} className="block text-sm font-semibold text-[#0E1116] mb-1">
            Name <span className="text-[#B3261E]">*</span>
          </label>
          <input
            ref={nameInputRef}
            id={`${baseId}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onFocus={markStarted}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) {
                setErrors((prev) => ({ ...prev, name: validateField('name', e.target.value) || undefined }));
              }
            }}
            onBlur={() =>
              setErrors((prev) => ({ ...prev, name: validateField('name') || undefined }))
            }
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
            className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#D5DCE6] bg-white text-[#0E1116] text-base focus:border-[#1456C8]"
          />
          {errors.name && (
            <p id={`${baseId}-name-err`} className="mt-1 text-sm text-[#B3261E] font-medium">
              {errors.name}
            </p>
          )}
        </div>

        {/* 2. Mobile phone + 4. ZIP code */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor={`${baseId}-phone`} className="block text-sm font-semibold text-[#0E1116] mb-1">
              Mobile phone <span className="text-[#B3261E]">*</span>
            </label>
            <input
              ref={phoneInputRef}
              id={`${baseId}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              value={phone}
              onFocus={markStarted}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) {
                  setErrors((prev) => ({
                    ...prev,
                    phone: validateField('phone', e.target.value) || undefined,
                  }));
                }
              }}
              onBlur={() =>
                setErrors((prev) => ({ ...prev, phone: validateField('phone') || undefined }))
              }
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${baseId}-phone-err` : undefined}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#D5DCE6] bg-white text-[#0E1116] text-base focus:border-[#1456C8] tabular-nums"
            />
            {errors.phone && (
              <p id={`${baseId}-phone-err`} className="mt-1 text-sm text-[#B3261E] font-medium">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${baseId}-zip`} className="block text-sm font-semibold text-[#0E1116] mb-1">
              ZIP code <span className="text-[#B3261E]">*</span>
            </label>
            <input
              ref={zipInputRef}
              id={`${baseId}-zip`}
              name="zip"
              type="text"
              inputMode="numeric"
              required
              maxLength={5}
              autoComplete="postal-code"
              value={zip}
              onFocus={markStarted}
              onChange={(e) => {
                setZip(e.target.value);
                if (errors.zip) {
                  setErrors((prev) => ({ ...prev, zip: validateField('zip', e.target.value) || undefined }));
                }
              }}
              onBlur={() =>
                setErrors((prev) => ({ ...prev, zip: validateField('zip') || undefined }))
              }
              aria-invalid={Boolean(errors.zip)}
              aria-describedby={errors.zip ? `${baseId}-zip-err` : undefined}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#D5DCE6] bg-white text-[#0E1116] text-base focus:border-[#1456C8] tabular-nums"
            />
            {errors.zip && (
              <p id={`${baseId}-zip-err`} className="mt-1 text-sm text-[#B3261E] font-medium">
                {errors.zip}
              </p>
            )}
          </div>
        </div>

        {/* 3. What needs washing (multi-select chips) */}
        <div>
          <span className="block text-sm font-semibold text-[#0E1116] mb-2">
            What needs washing <span className="text-[#B3261E]">*</span>
          </span>
          <div
            ref={surfaceGroupRef}
            role="group"
            aria-label="What needs washing"
            aria-describedby={errors.surfaces ? `${baseId}-surfaces-err` : undefined}
            className="flex flex-wrap gap-2"
          >
            {surfaceOptions.map((label) => {
              const selected = selectedSurfaces.includes(label);
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleSurface(label)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-[#F7F9FC] text-[#0E1116] border-[#D5DCE6] hover:border-[#1456C8]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          {errors.surfaces && (
            <p id={`${baseId}-surfaces-err`} className="mt-1.5 text-sm text-[#B3261E] font-medium">
              {errors.surfaces}
            </p>
          )}
        </div>

        {/* Optional disclosure: Email, notes, and photo upload */}
        <div className="pt-1">
          <button
            type="button"
            aria-expanded={detailsOpen}
            onClick={() => {
              markStarted();
              setDetailsOpen((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456C8] hover:underline min-h-[44px] cursor-pointer"
          >
            <span>Add details or photos (optional)</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${detailsOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {detailsOpen && (
            <div className="mt-3 space-y-3.5 pt-3 border-t border-[#D5DCE6]">
              <div>
                <label htmlFor={`${baseId}-email`} className="block text-sm font-semibold text-[#0E1116] mb-1">
                  Email (optional)
                </label>
                <input
                  id={`${baseId}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border border-[#D5DCE6] bg-white text-[#0E1116] text-base"
                />
              </div>

              <div>
                <label htmlFor={`${baseId}-notes`} className="block text-sm font-semibold text-[#0E1116] mb-1">
                  Anything we should know?
                </label>
                <textarea
                  id={`${baseId}-notes`}
                  name="notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5DCE6] bg-white text-[#0E1116] text-base"
                />
              </div>

              <div>
                <label htmlFor={`${baseId}-photos`} className="block text-sm font-semibold text-[#0E1116] mb-1">
                  Photos (up to 5, optional)
                </label>
                <label
                  htmlFor={`${baseId}-photos`}
                  className="flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-lg border border-dashed border-[#D5DCE6] bg-[#F7F9FC] text-sm font-semibold text-[#1456C8] hover:border-[#1456C8] cursor-pointer"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>Choose photos ({photos.length}/5)</span>
                </label>
                <input
                  id={`${baseId}-photos`}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoSelect}
                  className="sr-only"
                />
                {photos.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {photos.map((photo, idx) => (
                      <div
                        key={`${photo.name}-${idx}`}
                        className="relative w-16 h-16 rounded border border-[#D5DCE6] overflow-hidden bg-[#F7F9FC]"
                      >
                        {photo.dataUrl && (
                          <img
                            src={photo.dataUrl}
                            alt={photo.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                          aria-label={`Remove ${photo.name}`}
                          className="absolute top-0.5 right-0.5 w-6 h-6 rounded-full bg-[#0E1116]/85 text-white flex items-center justify-center cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Unchecked SMS consent line if SMS offered */}
        {site.business.smsOffered && (
          <div className="flex items-start gap-2.5">
            <input
              id={`${baseId}-sms`}
              type="checkbox"
              checked={smsConsent}
              onChange={(e) => {
                markStarted();
                setSmsConsent(e.target.checked);
              }}
              className="mt-1 w-5 h-5 rounded border-[#D5DCE6] accent-[#0B1F3A] cursor-pointer shrink-0"
            />
            <label htmlFor={`${baseId}-sms`} className="text-sm text-[#4A5565] cursor-pointer">
              Text me about my quote
            </label>
          </div>
        )}

        {submitError && (
          <div
            role="alert"
            className="p-3 rounded-lg bg-[#B3261E]/10 border border-[#B3261E]/30 text-sm text-[#B3261E] font-semibold"
          >
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-14 px-6 rounded-lg bg-[#FFC72C] text-[#0E1116] font-bold text-lg hover:brightness-95 active:scale-[0.99] transition cursor-pointer disabled:opacity-60"
        >
          {isSubmitting ? 'Sending...' : 'Get my free quote'}
        </button>

        <p className="text-xs text-[#4A5565] text-center m-0">
          No spam. We only use your details to send your quote.
        </p>
      </div>
    </form>
  );
}
