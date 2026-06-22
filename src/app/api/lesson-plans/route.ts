import { NextResponse } from "next/server";
import { readLessonPlans, writeLessonPlans } from "@/lib/lessonPlansStorage";
import { LessonPlan } from "@/types";

function isValidLessonPlans(value: unknown): value is LessonPlan[] {
  if (!Array.isArray(value)) return false;
  return value.every(
    (item) =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as LessonPlan).id === "string"
  );
}

export async function GET() {
  try {
    const { lessonPlans, persisted } = await readLessonPlans();
    return NextResponse.json({ lessonPlans, persisted });
  } catch (error) {
    console.error("Failed to read lesson plans", error);
    return NextResponse.json(
      { error: "Failed to read lesson plans" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("lessonPlans" in body) ||
      !isValidLessonPlans((body as { lessonPlans: unknown }).lessonPlans)
    ) {
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 }
      );
    }

    const persisted = await writeLessonPlans(
      (body as { lessonPlans: LessonPlan[] }).lessonPlans
    );
    return NextResponse.json({ ok: true, persisted });
  } catch (error) {
    console.error("Failed to save lesson plans", error);
    return NextResponse.json(
      { error: "Failed to save lesson plans" },
      { status: 500 }
    );
  }
}
