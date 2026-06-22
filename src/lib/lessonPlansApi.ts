import { LessonPlan } from "../types";

const STORAGE_KEY = "lesson-plans";

function loadFromLocalStorage(): LessonPlan[] | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (
      !Array.isArray(parsed) ||
      !parsed.every(
        (item) =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as LessonPlan).id === "string"
      )
    ) {
      return null;
    }

    return parsed as LessonPlan[];
  } catch {
    return null;
  }
}

function saveToLocalStorage(plans: LessonPlan[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
}

function clearLocalStorage(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export async function loadLessonPlans(): Promise<LessonPlan[]> {
  const response = await fetch("/api/lesson-plans");

  if (!response.ok) {
    const local = loadFromLocalStorage();
    if (local) return local;
    throw new Error("Failed to load lesson plans");
  }

  const data = (await response.json()) as {
    lessonPlans: LessonPlan[];
    persisted?: boolean;
  };

  if (data.persisted) {
    clearLocalStorage();
    return data.lessonPlans;
  }

  return loadFromLocalStorage() ?? data.lessonPlans;
}

export async function saveLessonPlans(plans: LessonPlan[]): Promise<void> {
  saveToLocalStorage(plans);

  const response = await fetch("/api/lesson-plans", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lessonPlans: plans }),
  });

  if (!response.ok) {
    console.warn("Server could not save lesson plans; using browser storage instead.");
  }
}
