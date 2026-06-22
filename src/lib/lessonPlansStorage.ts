import { promises as fs } from "fs";
import path from "path";
import { initialLessonPlans } from "../data/mockData";
import { LessonPlan } from "../types";

const DATA_DIR = path.join(process.cwd(), "data");
const LESSON_PLANS_FILE = path.join(DATA_DIR, "lesson-plans.json");

export type ReadLessonPlansResult = {
  lessonPlans: LessonPlan[];
  persisted: boolean;
};

function isValidLessonPlans(value: unknown): value is LessonPlan[] {
  if (!Array.isArray(value)) return false;
  return value.every(
    (item) =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as LessonPlan).id === "string"
  );
}

async function tryWriteLessonPlans(plans: LessonPlan[]): Promise<boolean> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(
      LESSON_PLANS_FILE,
      JSON.stringify(plans, null, 2),
      "utf-8"
    );
    return true;
  } catch {
    return false;
  }
}

export async function readLessonPlans(): Promise<ReadLessonPlansResult> {
  try {
    const raw = await fs.readFile(LESSON_PLANS_FILE, "utf-8");
    const parsed: unknown = JSON.parse(raw);

    if (isValidLessonPlans(parsed)) {
      return { lessonPlans: parsed, persisted: true };
    }
  } catch {
    // File missing, unreadable, or invalid JSON.
  }

  const wrote = await tryWriteLessonPlans(initialLessonPlans);
  return { lessonPlans: initialLessonPlans, persisted: wrote };
}

export async function writeLessonPlans(plans: LessonPlan[]): Promise<boolean> {
  if (!isValidLessonPlans(plans)) {
    throw new Error("Invalid lesson plans data");
  }

  return tryWriteLessonPlans(plans);
}
