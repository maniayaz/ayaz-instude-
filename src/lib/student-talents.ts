export interface StudentTalent {
  student: string;
  talent: string;
  details: string;
  createdAt?: string;
}

export const STUDENT_TALENTS_STORAGE_KEY = "ayaz-student-talents";
export const STUDENT_TALENTS_UPDATED_EVENT = "ayaz-student-talents-updated";

export function loadStudentTalents(): StudentTalent[] {
  if (typeof window === "undefined") return [];
  const savedTalents = window.localStorage.getItem(STUDENT_TALENTS_STORAGE_KEY);
  if (!savedTalents) return [];

  try {
    const parsed: unknown = JSON.parse(savedTalents);
    if (!Array.isArray(parsed)) {
      console.error("Saved student talents must be an array.");
      return [];
    }

    const talents = parsed.filter(isStudentTalent);
    if (talents.length !== parsed.length) console.error("Some saved student talents were invalid and were skipped.");
    return talents;
  } catch (error) {
    console.error("Could not read saved student talents.", error);
    return [];
  }
}

export function saveStudentTalents(talents: StudentTalent[]) {
  window.localStorage.setItem(STUDENT_TALENTS_STORAGE_KEY, JSON.stringify(talents));
  window.dispatchEvent(new Event(STUDENT_TALENTS_UPDATED_EVENT));
}

function isStudentTalent(value: unknown): value is StudentTalent {
  if (!value || typeof value !== "object") return false;
  return "student" in value && typeof value.student === "string"
    && "talent" in value && typeof value.talent === "string"
    && "details" in value && typeof value.details === "string"
    && (!("createdAt" in value) || typeof value.createdAt === "string");
}
