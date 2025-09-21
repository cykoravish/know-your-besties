// app/api/questions/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Questionnaire from "@/models/QuestionSet";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();

    const newQ = await Questionnaire.create({ questions: body });

    return NextResponse.json({
      success: true,
      shareLink: `/answer/${newQ._id}`,
      resultsLink: `/results/${newQ._id}`,
    });
  } catch (error) {
    console.error("Error saving questions:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save" },
      { status: 500 }
    );
  }
}
