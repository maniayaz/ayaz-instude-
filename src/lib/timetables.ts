export const TIMETABLE_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export type TimetableDay = (typeof TIMETABLE_DAYS)[number];

export interface TimetableEntry {
  id: string;
  course: string;
  teacher: string;
  day: TimetableDay;
  startTime: string;
  endTime: string;
  room: string;
}

export const TIMETABLE_STORAGE_KEY = "ayaz-timetable";
export const TIMETABLE_UPDATED_EVENT = "ayaz-timetable-updated";

export function loadTimetableEntries(): TimetableEntry[] {
  if (typeof window === "undefined") return [];
  const savedEntries = window.localStorage.getItem(TIMETABLE_STORAGE_KEY);
  if (!savedEntries) return [];

  try {
    const parsed: unknown = JSON.parse(savedEntries);
    if (!Array.isArray(parsed)) {
      console.error("Saved timetable entries must be an array.");
      return [];
    }

    const entries = parsed.filter(isTimetableEntry);
    if (entries.length !== parsed.length) console.error("Some saved timetable entries were invalid and were skipped.");
    return entries;
  } catch (error) {
    console.error("Could not read saved timetable entries.", error);
    return [];
  }
}

export function saveTimetableEntries(entries: TimetableEntry[]) {
  window.localStorage.setItem(TIMETABLE_STORAGE_KEY, JSON.stringify(entries));
  window.dispatchEvent(new Event(TIMETABLE_UPDATED_EVENT));
}

function isTimetableEntry(value: unknown): value is TimetableEntry {
  if (!value || typeof value !== "object") return false;
  return "id" in value && typeof value.id === "string"
    && "course" in value && typeof value.course === "string"
    && "teacher" in value && typeof value.teacher === "string"
    && "day" in value && isTimetableDay(value.day)
    && "startTime" in value && typeof value.startTime === "string"
    && "endTime" in value && typeof value.endTime === "string"
    && "room" in value && typeof value.room === "string";
}

function isTimetableDay(value: unknown): value is TimetableDay {
  return typeof value === "string" && TIMETABLE_DAYS.some((day) => day === value);
}
