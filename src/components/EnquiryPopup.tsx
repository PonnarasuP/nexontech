import { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, MessageCircle, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  ENQUIRY_LIMITS,
  generateRefCode,
  submitEnquiryToFirestore,
} from '../services/enquiries';
import { trackEvent } from '../utils/analytics';

const STORAGE_KEY = 'nexontech-last-inquiry';

const ENQUIRY_TOPICS = [
  'Embedded SW Automation Testing',
  'Test Automation Framework',
  'Excel / Tally Automation',
  'GST Billing / Supermarket POS',
  'Stock Trading Automation',
  'Other Custom Software',
];

interface EnquiryPopupProps {
  open: boolean;
  onClose: () => void;
}

interface QuickEnquiryRecord {
  id: string;
  name: string;
  contact: string;
  topic: string;
  message: string;
}

export function EnquiryPopup({ open, onClose }: EnquiryPopupProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState(ENQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<QuickEnquiryRecord | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (name.trim().length < ENQUIRY_LIMITS.nameMin) {
      setError('Please enter your name.');
      return;
    }
    if (contact.trim().length < 6) {
      setError('Please enter your WhatsApp number or email.');
      return;
    }
    if (message.trim().length < ENQUIRY_LIMITS.messageMin) {
      setError('Please add a brief line about what you want to automate.');
      return;
    }

    setSubmitting(true);
    setError('');

    const refCode = generateRefCode();

    try {
      await submitEnquiryToFirestore({
        refCode,
        name: name.trim(),
        contact: contact.trim(),
        company: 'Quick Enquiry',
        sector: 'MSME / Enterprise',
        focus: topic,
        message: message.trim(),
        source: 'enquiry_popup',
      });

      const record: QuickEnquiryRecord = {
        id: refCode,
        name: name.trim().slice(0, ENQUIRY_LIMITS.nameMax),
        contact: contact.trim().slice(0, ENQUIRY_LIMITS.contactMax),
        topic,
        message: message.trim().slice(0, ENQUIRY_LIMITS.messageMax),
      };

      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            id: record.id,
            name: record.name,
            email: record.contact,
            company: 'Quick Enquiry',
            sector: 'MSME / Enterprise',
            focus: record.topic,
            message: record.message,
            submittedAt: new Date().toLocaleString(undefined, {
              dateStyle: 'medium',
              timeStyle: 'short',
            }),
          })
        );
      } catch {
        // Ignore storage quota issues
      }

      trackEvent('enquiry_submitted', {
        source: 'enquiry_popup',
        focus: topic,
      });

      setSubmitted(record);
    } catch {
      setError(
        'Could not save your enquiry right now. Please try again or contact us on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(null);
    setName('');
    setContact('');
    setMessage('');
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-popup-title"
      className="nt-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="nt-modal-panel relative w-full max-w-md rounded-2xl border border-[#DCDFE6] dark:border-[#2C3240] bg-[#FFFFFF] dark:bg-[#13151B] text-[#111318] dark:text-[#F3F4F6] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Crisp top neon accent rule */}
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#2D7A00] via-[#A3FF12] to-[#2D7A00] dark:from-[#5D9E00] dark:via-[#A3FF12] dark:to-[#5D9E00]"
        />

        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="space-y-2">
              <BrandLogo size="sm" />
              <div>
                <h2
                  id="enquiry-popup-title"
                  className="font-display font-bold text-2xl tracking-tight text-[#111318] dark:text-[#F5F7FA] leading-tight"
                >
                  Ask for a Free Demo
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#525866] dark:text-[#9CA3AF]">
                  Share your requirement in 20 seconds—we reply within 1 business day.
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close enquiry popup"
              onClick={onClose}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DCDFE6] dark:border-[#2A2F3A] text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F5F7FA] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {submitted ? (
            <div className="nt-card-enter space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#2D7A00] dark:text-[#A3FF12] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display font-semibold text-lg text-[#111318] dark:text-[#F5F7FA]">
                    Enquiry Saved ({submitted.id})
                  </h3>
                  <p className="mt-1 text-sm text-[#525866] dark:text-[#9CA3AF]">
                    Thanks, {submitted.name}. Your request is saved securely—you can also message us directly on WhatsApp or email.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href={`https://wa.me/919962783386?text=${encodeURIComponent(
                    `Hello NexonTech (${submitted.id}),\nName: ${submitted.name}\nContact: ${submitted.contact}\nTopic: ${submitted.topic}\n\n${submitted.message}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Send via WhatsApp
                </a>
                <a
                  href={`mailto:nexontech.solution@gmail.com?subject=${encodeURIComponent(
                    `Free Demo Request: ${submitted.topic} (${submitted.id})`
                  )}&body=${encodeURIComponent(
                    `Name: ${submitted.name}\nContact: ${submitted.contact}\nTopic: ${submitted.topic}\n\n${submitted.message}`
                  )}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg border border-[#DCDFE6] dark:border-[#2A2F3A] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors"
                >
                  Send via Email
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="py-2 text-xs font-medium text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div>
                <label
                  htmlFor="popup-name"
                  className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                >
                  Your Name
                </label>
                <input
                  id="popup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="popup-contact"
                  className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                >
                  WhatsApp Number or Email
                </label>
                <input
                  id="popup-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 98XXXXXXXX or name@company.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="popup-topic"
                  className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                >
                  Requirement Area
                </label>
                <select
                  id="popup-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
                >
                  {ENQUIRY_TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="popup-message"
                  className="block text-xs font-medium text-[#111318] dark:text-[#E5E7EB] mb-1"
                >
                  Brief Requirement
                </label>
                <textarea
                  id="popup-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your test rig, billing counter, or Excel sheet..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors resize-none"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-[#B91C1C] dark:text-[#FCA5A5]">
                  {error}
                </p>
              )}

              <div className="pt-1 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Saving...
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3 py-2.5 text-xs font-medium text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F3F4F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Later
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
