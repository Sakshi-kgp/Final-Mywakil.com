import Lawyer from "../models/Lawyer.js";

export const addLawyer = async (req, res) => {
  try {
    const data = req.body;

    const lawyer = new Lawyer({
      fullName: data.fullName,
      email: data.email,
      mobileNumber: data.mobileNumber,
      city: data.city,
      state: data.state,

      specialization: data.specializations,
      practiceAreas: data.practiceAreas,
      yearsOfExperience: data.yearsOfExperience,
      placeOfPractice: data.placeOfPractice,

      consultationFee: data.consultationFee,
      profileBio: data.profileBio,

      languagesKnown: data.languagesKnown,

      profilePhoto: req.files?.profilePhoto?.[0]?.filename,
      resume: req.files?.resume?.[0]?.filename,
    });

    await lawyer.save();

    res.status(201).json({ message: "Lawyer registered successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ ADD THIS
export const getLawyers = async (req, res) => {
  try {
    const lawyers = await Lawyer.find();
    res.status(200).json(lawyers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};