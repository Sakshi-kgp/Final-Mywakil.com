import mongoose from "mongoose";

const lawyerSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  mobileNumber: String,
  city: String,
  state: String,

  specialization: String,
  practiceAreas: [String],
  yearsOfExperience: String,
  placeOfPractice: String,

  consultationFee: Number,
  profileBio: String,

  languagesKnown: [String],

  // Files (we'll store filename for now)
  profilePhoto: String,
  resume: String,

}, { timestamps: true });

export default mongoose.model("Lawyer", lawyerSchema);