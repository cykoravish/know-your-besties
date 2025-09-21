import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Questionnaire from "@/models/QuestionSet";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const {id} = await params;
    const q = await Questionnaire.findById(id);
    if (!q) {
      return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, questions: q.questions });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}
