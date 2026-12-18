import express from "express";
import CareerApplication from "../models/CareerApplication.js";

import {
  verifyUser,
  requireAdmin,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

// Allowed application statuses
const allowedStatuses = [
  "pending",
  "reviewing",
  "shortlisted",
  "selected",
  "rejected",
];

// Prevent caching of private application data
router.use((req, res, next) => {
  res.set("Cache-Control", "private, no-store");
  next();
});

// Protect all career admin APIs
router.use(verifyUser, requireAdmin);

// Escape special characters in search text
const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// Validate MongoDB ObjectId
const isValidId = (id) => {
  return /^[a-fA-F0-9]{24}$/.test(id);
};

// Fields required in application list
const listFields =
  "name phone state district area position experience status createdAt";

// Fields required in application details
const detailFields =
  `${listFields} medium skills newsIdea workLink consent consentAt updatedAt`;


// ========================================
// GET ALL CAREER APPLICATIONS (PAGINATED)
// ========================================

router.get("/applications", async (req, res) => {
  try {
    const requestedPage = Math.max(
      parseInt(req.query.page, 10) || 1,
      1
    );

    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 10, 1),
      50
    );

    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim().slice(0, 100)
        : "";

    const status =
      typeof req.query.status === "string"
        ? req.query.status.trim()
        : "";

    const filter = {};

    // Filter by application status
    if (status) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application status",
        });
      }

      filter.status = status;
    }

    // Search applications
    if (search) {
      const searchRegex = new RegExp(
        escapeRegex(search),
        "i"
      );

      const positionRegex = new RegExp(
        escapeRegex(search.replace(/\s+/g, "-")),
        "i"
      );

      filter.$or = [
        { name: searchRegex },
        { phone: searchRegex },
        { state: searchRegex },
        { district: searchRegex },
        { area: searchRegex },
        { position: positionRegex },
        { experience: searchRegex },
      ];
    }

    // Count matching applications
    const total =
      await CareerApplication.countDocuments(filter);

    const totalPages = Math.max(
      1,
      Math.ceil(total / limit)
    );

    const page = Math.min(
      requestedPage,
      totalPages
    );

    const skip = (page - 1) * limit;

    // Fetch only requested page
    const applications = await CareerApplication
      .find(filter)
      .select(listFields)
      .sort({
        createdAt: -1,
        _id: -1,
      })
      .skip(skip)
      .limit(limit)
      .lean();

    return res.status(200).json({
      success: true,

      message: "Career applications fetched successfully",

      data: applications,

      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    });

  } catch (error) {
    console.error(
      "Get Career Applications Error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch career applications",
    });
  }
});


// ========================================
// GET SINGLE CAREER APPLICATION DETAILS
// ========================================

router.get("/applications/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    const application = await CareerApplication
      .findById(id)
      .select(detailFields)
      .lean();

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Career application not found",
      });
    }

    return res.status(200).json({
      success: true,

      message: "Application details fetched successfully",

      data: application,
    });

  } catch (error) {
    console.error(
      "Get Career Application Details Error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch application details",
    });
  }
});


// ========================================
// UPDATE CAREER APPLICATION STATUS
// ========================================

router.patch(
  "/applications/:id/status",
  async (req, res) => {
    try {
      const { id } = req.params;

      const status = req.body?.status;

      // Validate application ID
      if (!isValidId(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application ID",
        });
      }

      // Validate application status
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application status",
        });
      }

      // Update application
      const application =
        await CareerApplication.findByIdAndUpdate(
          id,
          {
            $set: {
              status,
            },
          },
          {
            new: true,
            runValidators: true,
          }
        )
          .select(detailFields)
          .lean();

      if (!application) {
        return res.status(404).json({
          success: false,
          message: "Career application not found",
        });
      }

      return res.status(200).json({
        success: true,

        message: "Application status updated successfully",

        data: application,
      });

    } catch (error) {
      console.error(
        "Update Career Application Status Error:",
        error.name
      );

      return res.status(500).json({
        success: false,
        message: "Failed to update application status",
      });
    }
  }
);

export default router;