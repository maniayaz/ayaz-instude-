export interface CourseApplication {
  type?: "Student" | "Teacher";
  name: string;
  phone: string;
  email: string;
  course: string;
  submittedAt: string;
}

export const COURSE_APPLICATIONS_STORAGE_KEY = "ayaz-course-applications";
export const COURSE_APPLICATIONS_UPDATED_EVENT = "ayaz-course-applications-updated";

export function loadCourseApplications(): CourseApplication[] {
  if (typeof window === "undefined") return [];
  const savedApplications = window.localStorage.getItem(COURSE_APPLICATIONS_STORAGE_KEY);
  if (!savedApplications) return [];

  try {
    const parsed: unknown = JSON.parse(savedApplications);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isCourseApplication);
  } catch (error) {
    console.error("Could not read course applications.", error);
    return [];
  }
}

export function saveCourseApplication(application: CourseApplication) {
  const applications = loadCourseApplications();
  const nextApplications = [application, ...applications];
  window.localStorage.setItem(COURSE_APPLICATIONS_STORAGE_KEY, JSON.stringify(nextApplications));
  window.dispatchEvent(new Event(COURSE_APPLICATIONS_UPDATED_EVENT));
}

function isCourseApplication(value: unknown): value is CourseApplication {
  if (!value || typeof value !== "object") return false;
  return "name" in value && typeof value.name === "string"
    && "phone" in value && typeof value.phone === "string"
    && "email" in value && typeof value.email === "string"
    && "course" in value && typeof value.course === "string"
    && "submittedAt" in value && typeof value.submittedAt === "string"
    && (!("type" in value) || value.type === "Student" || value.type === "Teacher");
}
