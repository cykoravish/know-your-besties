// models/Answer.ts
import { Schema, model, models } from "mongoose";

const AnswerSchema = new Schema(
  {
    questionnaireId: {
      type: Schema.Types.ObjectId,
      ref: "Questionnaire",
      required: true,
    },
    responses: {
      type: Map,
      of: String, // key = question._id, value = user answer
      required: true,
    },
  },
  { timestamps: true }
);

export default models.Answer || model("Answer", AnswerSchema);
