export interface SuccessStory {
  name: string;
  course: string;
  quote: string;
  createdAt?: string;
}

export const SUCCESS_STORIES_STORAGE_KEY = "ayaz-success-stories";
export const SUCCESS_STORIES_UPDATED_EVENT = "ayaz-success-stories-updated";

export function loadSuccessStories(): SuccessStory[] {
  if (typeof window === "undefined") return [];
  const savedStories = window.localStorage.getItem(SUCCESS_STORIES_STORAGE_KEY);
  if (!savedStories) return [];

  try {
    const parsed: unknown = JSON.parse(savedStories);
    if (!Array.isArray(parsed)) {
      console.error("Saved success stories must be an array.");
      return [];
    }

    const stories = parsed.filter(isSuccessStory);
    if (stories.length !== parsed.length) console.error("Some saved success stories were invalid and were skipped.");
    return stories;
  } catch (error) {
    console.error("Could not read saved success stories.", error);
    return [];
  }
}

export function saveSuccessStories(stories: SuccessStory[]) {
  window.localStorage.setItem(SUCCESS_STORIES_STORAGE_KEY, JSON.stringify(stories));
  window.dispatchEvent(new Event(SUCCESS_STORIES_UPDATED_EVENT));
}

function isSuccessStory(value: unknown): value is SuccessStory {
  if (!value || typeof value !== "object") return false;
  return "name" in value && typeof value.name === "string"
    && "course" in value && typeof value.course === "string"
    && "quote" in value && typeof value.quote === "string"
    && (!("createdAt" in value) || typeof value.createdAt === "string");
}
