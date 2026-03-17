import { Schema, model } from "mongoose";

const radianitePointSchema = new Schema({
  code:   { type: String, required: true, unique: true },
  amount: { type: Number, required: true },
});

export default model("RadianitePoint", radianitePointSchema);