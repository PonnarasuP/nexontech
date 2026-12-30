import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export type EnquirySource = 'contact_form' | 'enquiry_popup';

export interface EnquiryInput {
  refCode: string;
  name: string;
  contact: string;
  company: string;
  sector: string;
  focus: string;
  message: string;
  source: EnquirySource;
}

export const ENQUIRY_LIMITS = {
  refCodePattern: /^NT-[0-9]{6}$/,
  nameMin: 2,
  nameMax: 120,
  contactMin: 5,
  contactMax: 160,
  companyMin: 2,
  companyMax: 160,
  sectorMin: 2,
  sectorMax: 80,
  focusMin: 2,
  focusMax: 120,
  messageMin: 8,
  messageMax: 2000,
} as const;

export function generateRefCode(): string {
  const digits = Date.now().toString().slice(-6).padStart(6, '0');
  return `NT-${digits}`;
}

function clampString(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export async function submitEnquiryToFirestore(input: EnquiryInput): Promise<{ docId: string; refCode: string }> {
  const refCode = ENQUIRY_LIMITS.refCodePattern.test(input.refCode)
    ? input.refCode
    : generateRefCode();

  const payload = {
    refCode,
    name: clampString(input.name, ENQUIRY_LIMITS.nameMax),
    contact: clampString(input.contact, ENQUIRY_LIMITS.contactMax),
    company: clampString(input.company, ENQUIRY_LIMITS.companyMax),
    sector: clampString(input.sector, ENQUIRY_LIMITS.sectorMax),
    focus: clampString(input.focus, ENQUIRY_LIMITS.focusMax),
    message: clampString(input.message, ENQUIRY_LIMITS.messageMax),
    source: input.source,
    status: 'new' as const,
    createdAt: serverTimestamp(),
  };

  if (
    payload.name.length < ENQUIRY_LIMITS.nameMin ||
    payload.contact.length < ENQUIRY_LIMITS.contactMin ||
    payload.company.length < ENQUIRY_LIMITS.companyMin ||
    payload.sector.length < ENQUIRY_LIMITS.sectorMin ||
    payload.focus.length < ENQUIRY_LIMITS.focusMin ||
    payload.message.length < ENQUIRY_LIMITS.messageMin
  ) {
    throw new Error('Please fill in all required fields before submitting.');
  }

  const enquiriesCol = collection(db, 'enquiries');
  const targetRef = doc(enquiriesCol);
  const path = `enquiries/${targetRef.id}`;

  try {
    await setDoc(targetRef, payload);
    return { docId: targetRef.id, refCode };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
