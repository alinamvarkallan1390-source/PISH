import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { deleteExercise } from "@/lib/exercises-store";

export const dynamic = "force-dynamic";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!isAdminRequest(request)) {
    return NextResponse.json(
      { error: "UNAUTHORIZED", message: "گذرواژهٔ مدیریت نادرست است." },
      { status: 401 },
    );
  }

  const { id } = await params;
  if (!/^[0-9a-fA-F-]{36}$/.test(id)) {
    return NextResponse.json(
      { error: "INVALID_ID", message: "شناسهٔ تمرین نامعتبر است." },
      { status: 400 },
    );
  }

  try {
    const removed = await deleteExercise(id);
    if (!removed) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "تمرین پیدا نشد." },
        { status: 404 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        error: "NO_DATABASE",
        message: "حذف از پایگاه داده انجام نشد. اتصال پایگاه داده را بررسی کنید.",
      },
      { status: 503 },
    );
  }
}
