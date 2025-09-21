import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Answer from "@/models/Answer";
import Questionnaire from "@/models/QuestionSet";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB();
    const { id } = await params;
    const questionnaire = await Questionnaire.findById(id);
    if (!questionnaire) {
      return NextResponse.json(
        { success: false, error: "Questionnaire not found" },
        { status: 404 }
      );
    }

    const answers = await Answer.find({ questionnaireId: id });

    return NextResponse.json({
      success: true,
      questionnaire,
      answers,
    });
  } catch (error) {
    console.error("Error fetching results:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch results" },
      { status: 500 }
    );
  }
}
