import { promises as fs } from "fs";
import path from "path";
import { initialLessonPlans } from "../data/mockData";
import { LessonPlan } from "../types";

const DATA_DIR = path.join(process.cwd(), "data");
const LESSON_PLANS_FILE = path.join(DATA_DIR, "lesson-plans.json");

function isValidLessonPlans(value: unknown): value is LessonPlan[] {
  if (!Array.isArray(value)) return false;
  return value.every(
    (item) =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as LessonPlan).id === "string"
  );
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function seedAndWrite(): Promise<LessonPlan[]> {
  await ensureDataDir();
  await fs.writeFile(
    LESSON_PLANS_FILE,
    JSON.stringify(initialLessonPlans, null, 2),
    "utf-8"
  );
  return initialLessonPlans;
}

export async function readLessonPlans(): Promise<LessonPlan[]> {
  await ensureDataDir();

  try {
    const raw = await fs.readFile(LESSON_PLANS_FILE, "utf-8");
    const parsed: unknown = JSON.parse(raw);

    if (!isValidLessonPlans(parsed)) {
      return seedAndWrite();
    }

    return parsed;
  } catch {
    return seedAndWrite();
  }
}

export async function writeLessonPlans(plans: LessonPlan[]): Promise<void> {
  if (!isValidLessonPlans(plans)) {
    throw new Error("Invalid lesson plans data");
  }

  await ensureDataDir();
  await fs.writeFile(
    LESSON_PLANS_FILE,
    JSON.stringify(plans, null, 2),
    "utf-8"
  );
}
