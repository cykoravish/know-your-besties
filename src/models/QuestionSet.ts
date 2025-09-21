// models/Questionnaire.ts
import { Schema, model, models } from "mongoose";

const QuestionSchema = new Schema({
  type: { type: String, enum: ["mcq", "yesno", "open"], required: true },
  text: { type: String, required: true },
  options: [String], // Only used for MCQ
});

const QuestionnaireSchema = new Schema(
  {
    questions: [QuestionSchema],
  },
  { timestamps: true }
);

export default models.Questionnaire ||
  model("Questionnaire", QuestionnaireSchema);
