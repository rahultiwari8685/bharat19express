import mongoose from "mongoose";

import {
  POSITIONS,
  MEDIA,
  EXPERIENCE,
  SKILLS,
} from "../utils/careerValidation.js";

const careerApplicationSchema = new mongoose.Schema(
  {
    // Unique application reference number
    applicationNumber: {
      type: String,
      unique: true,
      sparse: true,
      immutable: true,
      trim: true,
      uppercase: true,
    },

    // Passport-size photograph
    profileImage: {
      type: Buffer,
      select: false,
    },

    // Photograph availability
    hasPhoto: {
      type: Boolean,
      default: false,
    },

    name: {
      type: String,
      trim: true,
      required: true,
      minlength: 2,
      maxlength: 100,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
      match: /^[6-9]\d{9}$/,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 254,
      default: "",
    },

    state: {
      type: String,
      trim: true,
      required: true,
      maxlength: 80,
    },

    district: {
      type: String,
      trim: true,
      required: true,
      maxlength: 80,
    },

    area: {
      type: String,
      trim: true,
      required: true,
      maxlength: 100,
    },

    position: {
      type: String,
      enum: POSITIONS,
      required: true,
    },

    medium: {
      type: String,
      enum: MEDIA,
      required: true,
    },

    highestQualification: {
      type: String,
      enum: [
        "10th",
        "12th",
        "diploma",
        "graduate",
        "postgraduate",
        "phd",
        "other",
        "",
      ],
      default: "",
    },

    experience: {
      type: String,
      enum: EXPERIENCE,
      required: true,
    },

    skills: {
      type: [
        {
          type: String,
          enum: SKILLS,
        },
      ],
      required: true,

      validate: {
        validator: (value) =>
          Array.isArray(value) && value.length > 0,

        message: "At least one skill is required",
      },
    },

    newsIdea: {
      type: String,
      trim: true,
      required: true,
      minlength: 10,
      maxlength: 2000,
    },

    workLink: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    consent: {
      type: Boolean,
      required: true,
      validate: (value) => value === true,
    },

    consentAt: {
      type: Date,
      required: true,
    },

    status: {
      type: String,

      enum: [
        "pending",
        "reviewing",
        "shortlisted",
        "selected",
        "rejected",
      ],

      default: "pending",
    },
  },

  {
    timestamps: true,
  }
);

// Database indexes
careerApplicationSchema.index({
  phone: 1,
  createdAt: -1,
});

careerApplicationSchema.index({
  status: 1,
  createdAt: -1,
});

careerApplicationSchema.index({
  district: 1,
  createdAt: -1,
});

careerApplicationSchema.index(
  { phone: 1 },
  { unique: true }
);

careerApplicationSchema.index(
  { email: 1 },
  { unique: true }
);

export default mongoose.models.CareerApplication ||
  mongoose.model(
    "CareerApplication",
    careerApplicationSchema
  );