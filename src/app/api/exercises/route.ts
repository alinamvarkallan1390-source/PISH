import { NextResponse } from "next/server";
import { safeExerciseUrl } from "@/lib/exercise-preview";
import { isAdminRequest } from "@/lib/admin-auth";
import {
  createExercise,
  dbConfigured,
  listExercises,
} from "@/lib/exercises-store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const wantsAll = url.searchParams.get("all") === "1";

  if (wantsAll && !isAdminRequest(request)) {
    return NextResponse.json(
      { error: "UNAUTHORIZED", message: "گذرواژهٔ مدیریت نادرست است." },
      { status: 401 },
    );
  }

  const { items, source } = await listExercises({
    includeUnpublished: wantsAll,
  });

  return NextResponse.json({
    items,
    source,
    dbConfigured: dbConfigured(),
  });
}

export async function POST(request: Request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json(
      { error: "UNAUTHORIZED", message: "گذرواژهٔ مدیریت نادرست است." },
      { status: 401 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "BAD_REQUEST", message: "داده‌های ارسالی نامعتبر است." },
      { status: 400 },
    );
  }

  const title = String(body.title ?? "").trim();
  const description = String(body.description ?? "").trim();

  if (title.length < 3) {
    return NextResponse.json(
      { error: "INVALID_TITLE", message: "عنوان تمرین را کامل وارد کنید." },
      { status: 400 },
    );
  }
  if (description.length < 3) {
    return NextResponse.json(
      { error: "INVALID_DESCRIPTION", message: "توضیح تمرین را وارد کنید." },
      { status: 400 },
    );
  }

  if (body.link && !safeExerciseUrl(String(body.link))) {
    return NextResponse.json(
      {
        error: "INVALID_LINK",
        message: "لینک خروجی باید یک آدرس معتبر http یا https باشد.",
      },
      { status: 400 },
    );
  }

  try {
    const exercise = await createExercise({
      title,
      course: body.course ? String(body.course) : null,
      language: body.language ? String(body.language) : null,
      difficulty: body.difficulty ? String(body.difficulty) : null,
      description,
      instructions: body.instructions ? String(body.instructions) : null,
      deadline: body.deadline ? String(body.deadline) : null,
      code: body.code ? String(body.code) : null,
      link: body.link ? String(body.link) : null,
      isPublished: body.isPublished === false ? false : true,
    });

    return NextResponse.json({ item: exercise }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        error: "NO_DATABASE",
        message:
          "ذخیره‌سازی روی پایگاه داده انجام نشد. اتصال پایگاه داده (DATABASE_URL) را بررسی کنید.",
      },
      { status: 503 },
    );
  }
}
