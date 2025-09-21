import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Answer from "@/models/Answer";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const {id} = await params;
    const body = await req.json();

    const newAnswer = await Answer.create({
      questionnaireId: id,
      responses: body, // { questionId: answer }
    });

    return NextResponse.json({ success: true, answerId: newAnswer._id });
  } catch (error) {
    console.error("Error saving answer:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save answers" },
      { status: 500 }
    );
  }
}
