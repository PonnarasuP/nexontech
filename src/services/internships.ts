import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export const INTERNSHIP_TRACKS = [
  'Embedded SW & HIL/SIL Testing',
  'Python & Test Frameworks',
  'Excel & Web Workflow Automation',
  'Display & Signal Monitoring',
] as const;

export type InternshipTrack = (typeof INTERNSHIP_TRACKS)[number];

export const INTERVIEW_WINDOWS = [
  'Mon–Sat · 10:00 AM – 01:00 PM IST',
  'Mon–Sat · 02:00 PM – 05:00 PM IST',
  'Mon–Sat · 05:30 PM – 07:00 PM IST',
] as const;

export const GRADUATION_YEARS = ['2025', '2026', '2027', '2028', '2029', '2030'] as const;

export const INTERNSHIP_LIMITS = {
  refCodePattern: /^INT-[0-9]{6}$/,
  gradYearPattern: /^20[2-3][0-9]$/,
  fullNameMin: 2,
  fullNameMax: 120,
  emailMin: 5,
  emailMax: 160,
  phoneMin: 8,
  phoneMax: 24,
  collegeMin: 2,
  collegeMax: 160,
  degreeMin: 2,
  degreeMax: 80,
  skillsMin: 2,
  skillsMax: 400,
  interviewWindowMax: 80,
  portfolioUrlMax: 300,
  noteMax: 1000,
} as const;

export interface InternshipInput {
  refCode: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  graduationYear: string;
  track: InternshipTrack;
  skills: string;
  interviewWindow: string;
  portfolioUrl: string;
  note: string;
}

export function generateInternshipRefCode(): string {
  const digits = Date.now().toString().slice(-6).padStart(6, '0');
  return `INT-${digits}`;
}

function clampString(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export async function submitInternshipToFirestore(
  input: InternshipInput
): Promise<{ docId: string; refCode: string }> {
  const refCode = INTERNSHIP_LIMITS.refCodePattern.test(input.refCode)
    ? input.refCode
    : generateInternshipRefCode();

  const payload = {
    refCode,
    fullName: clampString(input.fullName, INTERNSHIP_LIMITS.fullNameMax),
    email: clampString(input.email, INTERNSHIP_LIMITS.emailMax),
    phone: clampString(input.phone, INTERNSHIP_LIMITS.phoneMax),
    college: clampString(input.college, INTERNSHIP_LIMITS.collegeMax),
    degree: clampString(input.degree, INTERNSHIP_LIMITS.degreeMax),
    graduationYear: clampString(input.graduationYear, 4),
    track: input.track,
    skills: clampString(input.skills, INTERNSHIP_LIMITS.skillsMax),
    interviewWindow: clampString(input.interviewWindow, INTERNSHIP_LIMITS.interviewWindowMax),
    portfolioUrl: clampString(input.portfolioUrl, INTERNSHIP_LIMITS.portfolioUrlMax),
    note: clampString(input.note, INTERNSHIP_LIMITS.noteMax),
    status: 'registered' as const,
    createdAt: serverTimestamp(),
  };

  if (
    payload.fullName.length < INTERNSHIP_LIMITS.fullNameMin ||
    payload.email.length < INTERNSHIP_LIMITS.emailMin ||
    payload.phone.length < INTERNSHIP_LIMITS.phoneMin ||
    payload.college.length < INTERNSHIP_LIMITS.collegeMin ||
    payload.degree.length < INTERNSHIP_LIMITS.degreeMin ||
    !INTERNSHIP_LIMITS.gradYearPattern.test(payload.graduationYear) ||
    payload.skills.length < INTERNSHIP_LIMITS.skillsMin
  ) {
    throw new Error('Please complete all required registration fields.');
  }

  const colRef = collection(db, 'internships');
  const docRef = doc(colRef);
  const path = `internships/${docRef.id}`;

  try {
    await setDoc(docRef, payload);
    return { docId: docRef.id, refCode };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
