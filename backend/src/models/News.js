

import mongoose from "mongoose";


const newsSchema = new mongoose.Schema(
  {
  // Original news content
    title: {
      type: String,
      required: true,
      trim: true,
    },

    subtitle: {
      type: String,
      default: "",
    },

    content: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },


    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
      },
    ],

    slug: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    type: {
      type: Number,
      enum: [1, 2, 3],
      default: 2,
    },

    scheduledAt: {
      type: Date,
      default: null,
    },

    publishedAt: {
      type: Date,
      default: null,
    },

    views: {
      type: Number,
      default: 0,
    },

    shares: {
      type: Number,
      default: 0,
    },

    isScheduled: {
      type: Boolean,
      default: false,
    },

    youtubeUrl: {
      type: String,
      default: "",
    },

    videoType: {
      type: Number,
      default: 0,
    },

    thumbnail: {
      type: String,
      default: "",
    },
    thumbnailCaption: {
      type: String,
      default: '',
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

newsSchema.index(
  { title: 1, author: 1 },
  { unique: true }
);

// Faster automatic scheduled publishing
newsSchema.index({
  type: 1,
  isScheduled: 1,
  scheduledAt: 1,
});

// Faster published news sorting
newsSchema.index({
  type: 1,
  publishedAt: -1,
  createdAt: -1,
  _id: -1,
});

export default mongoose.model("News", newsSchema);
