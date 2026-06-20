import { LessonPlan } from "../types";

export async function loadLessonPlans(): Promise<LessonPlan[]> {
  const response = await fetch("/api/lesson-plans");

  if (!response.ok) {
    throw new Error("Failed to load lesson plans");
  }

  const data = (await response.json()) as { lessonPlans: LessonPlan[] };
  return data.lessonPlans;
}

export async function saveLessonPlans(plans: LessonPlan[]): Promise<void> {
  const response = await fetch("/api/lesson-plans", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lessonPlans: plans }),
  });

  if (!response.ok) {
    throw new Error("Failed to save lesson plans");
  }
}
