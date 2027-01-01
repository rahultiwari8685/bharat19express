// import express from "express";
// import CareerApplication from "../models/CareerApplication.js";

// import {
//   verifyUser,
//   requireAdmin,
// } from "../middlewares/authMiddleware.js";

// const router = express.Router();

// const allowedStatuses = [
//   "pending",
//   "reviewing",
//   "shortlisted",
//   "selected",
//   "rejected",
// ];

// router.use((req, res, next) => {
//   res.set("Cache-Control", "private, no-store");
//   next();
// });

// router.use(verifyUser, requireAdmin);

// const escapeRegex = (value) => {
//   return value.replace(
//     /[.*+?^${}()|[\]\\]/g,
//     "\\$&"
//   );
// };

// const isValidId = (id) => {
//   return (
//     typeof id === "string" &&
//     /^[a-fA-F0-9]{24}$/.test(id)
//   );
// };

// const listFields =
//   "applicationNumber hasPhoto name phone email highestQualification state district area position experience status createdAt";

// const detailFields =
//   `${listFields} medium skills newsIdea workLink consent consentAt updatedAt`;


// router.get("/applications", async (req, res) => {
//   try {
//     const requestedPage = Math.max(
//       parseInt(req.query.page, 10) || 1,
//       1
//     );

//     const limit = Math.min(
//       Math.max(
//         parseInt(req.query.limit, 10) || 10,
//         1
//       ),
//       50
//     );

//     const search =
//       typeof req.query.search === "string"
//         ? req.query.search.trim().slice(0, 100)
//         : "";

//     const status =
//       typeof req.query.status === "string"
//         ? req.query.status.trim()
//         : "";

//     const filter = {};

//     // Filter by application status
//     if (status) {
//       if (!allowedStatuses.includes(status)) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid application status",
//         });
//       }

//       filter.status = status;
//     }

//     // Search applications
//     if (search) {
//       const searchRegex = new RegExp(
//         escapeRegex(search),
//         "i"
//       );

//       const positionRegex = new RegExp(
//         escapeRegex(search.replace(/\s+/g, "-")),
//         "i"
//       );

//       filter.$or = [
//         { applicationNumber: searchRegex },
//         { name: searchRegex },
//         { phone: searchRegex },
//         { email: searchRegex },
//         { state: searchRegex },
//         { district: searchRegex },
//         { highestQualification: searchRegex },
//         { area: searchRegex },
//         { position: positionRegex },
//         { experience: searchRegex },
//       ];

//       // Support old application IDs
//       if (isValidId(search)) {
//         filter.$or.push({
//           _id: search,
//         });
//       }
//     }

//     const total =
//       await CareerApplication.countDocuments(filter);

//     const totalPages = Math.max(
//       1,
//       Math.ceil(total / limit)
//     );

//     const page = Math.min(
//       requestedPage,
//       totalPages
//     );

//     const skip = (page - 1) * limit;


//     const applications = await CareerApplication
//       .find(filter)
//       .select(listFields)
//       .sort({
//         createdAt: -1,
//         _id: -1,
//       })
//       .skip(skip)
//       .limit(limit)
//       .lean();

//     return res.status(200).json({
//       success: true,

//       message:
//         "Career applications fetched successfully",

//       data: applications,

//       pagination: {
//         page,
//         limit,
//         total,
//         totalPages,
//       },
//     });

//   } catch (error) {
//     console.error(
//       "Get Career Applications Error:",
//       error.name
//     );

//     return res.status(500).json({
//       success: false,

//       message:
//         "Failed to fetch career applications",
//     });
//   }
// });

// router.get("/applications/:id", async (req, res) => {
//   try {
//     const { id } = req.params;

//     if (!isValidId(id)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid application ID",
//       });
//     }

//     const application = await CareerApplication
//       .findById(id)
//       .select(detailFields)
//       .lean();

//     if (!application) {
//       return res.status(404).json({
//         success: false,
//         message: "Career application not found",
//       });
//     }

//     return res.status(200).json({
//       success: true,

//       message:
//         "Application details fetched successfully",

//       data: application,
//     });

//   } catch (error) {
//     console.error(
//       "Get Career Application Details Error:",
//       error.name
//     );

//     return res.status(500).json({
//       success: false,

//       message:
//         "Failed to fetch application details",
//     });
//   }
// });


// router.get(
//   "/applications/:id/photo",
//   async (req, res) => {
//     try {
//       const { id } = req.params;

//       if (!isValidId(id)) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid application ID",
//         });
//       }

//       const application = await CareerApplication
//         .findById(id)
//         .select("+profileImage");

//       if (!application) {
//         return res.status(404).json({
//           success: false,

//           message:
//             "Career application not found",
//         });
//       }

//       if (
//         !application.profileImage ||
//         !application.profileImage.length
//       ) {
//         return res.status(404).json({
//           success: false,

//           message:
//             "Applicant photograph not available",
//         });
//       }

//       const imageBuffer = Buffer.from(
//         application.profileImage
//       );

//       res.set({
//         "Content-Type": "image/jpeg",

//         "Cache-Control": "private, no-store",

//         "Content-Disposition":
//           `inline; filename="${id}.jpg"`,

//         "X-Content-Type-Options": "nosniff",

//         "Content-Length": imageBuffer.length,
//       });

//       return res.status(200).send(imageBuffer);

//     } catch (error) {
//       console.error(
//         "Get Career Application Photo Error:",
//         error.name
//       );

//       return res.status(500).json({
//         success: false,

//         message:
//           "Failed to fetch applicant photograph",
//       });
//     }
//   }
// );


// router.patch(
//   "/applications/:id/status",
//   async (req, res) => {
//     try {
//       const { id } = req.params;

//       const status = req.body?.status;

//       // Validate application ID
//       if (!isValidId(id)) {
//         return res.status(400).json({
//           success: false,

//           message: "Invalid application ID",
//         });
//       }

//       // Validate application status
//       if (!allowedStatuses.includes(status)) {
//         return res.status(400).json({
//           success: false,

//           message: "Invalid application status",
//         });
//       }

//       const application =
//         await CareerApplication.findByIdAndUpdate(
//           id,
//           {
//             $set: {
//               status,
//             },
//           },
//           {
//             new: true,
//             runValidators: true,
//           }
//         )
//           .select(detailFields)
//           .lean();

//       if (!application) {
//         return res.status(404).json({
//           success: false,

//           message:
//             "Career application not found",
//         });
//       }

//       return res.status(200).json({
//         success: true,

//         message:
//           "Application status updated successfully",

//         data: application,
//       });

//     } catch (error) {
//       console.error(
//         "Update Career Application Status Error:",
//         error.name
//       );

//       return res.status(500).json({
//         success: false,

//         message:
//           "Failed to update application status",
//       });
//     }
//   }
// );

// export default router;


import express from "express";
import ExcelJS from "exceljs";
import CareerApplication from "../models/CareerApplication.js";

import {
  verifyUser,
  requireAdmin,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

const allowedStatuses = [
  "pending",
  "reviewing",
  "shortlisted",
  "selected",
  "rejected",
];

router.use((req, res, next) => {
  res.set("Cache-Control", "private, no-store");
  next();
});

router.use(verifyUser, requireAdmin);

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const isValidId = (id) => {
  return (
    typeof id === "string" &&
    /^[a-fA-F0-9]{24}$/.test(id)
  );
};

const listFields =
  "applicationNumber hasPhoto name phone email highestQualification state district area position experience status createdAt";

const detailFields =
  `${listFields} medium skills newsIdea workLink consent consentAt updatedAt statusNote`;


// Get paginated applications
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

    if (status) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application status",
        });
      }

      filter.status = status;
    }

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
        { applicationNumber: searchRegex },
        { name: searchRegex },
        { phone: searchRegex },
        { email: searchRegex },
        { state: searchRegex },
        { district: searchRegex },
        { highestQualification: searchRegex },
        { area: searchRegex },
        { position: positionRegex },
        { experience: searchRegex },
      ];

      if (isValidId(search)) {
        filter.$or.push({
          _id: search,
        });
      }
    }

    const total =
      await CareerApplication.countDocuments(filter);

    const totalPages = Math.max(
      1,
      Math.ceil(total / limit)
    );

    const page = Math.min(requestedPage, totalPages);

    const skip = (page - 1) * limit;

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


// ==========================================
// EXPORT ALL CAREER APPLICATIONS TO EXCEL
// ==========================================

router.get("/applications/export", async (req, res) => {
  try {
    // Fetch all applications without pagination
    const applications = await CareerApplication
      .find({})
      .select(
        "applicationNumber name phone email highestQualification state district area position medium experience skills newsIdea workLink status createdAt"
      )
      .sort({
        createdAt: -1,
        _id: -1,
      })
      .lean();

    const workbook = new ExcelJS.Workbook();

    workbook.creator = "Bharat19Express";
    workbook.created = new Date();

    const worksheet = workbook.addWorksheet(
      "Career Applications"
    );

    const qualificationNames = {
      "10th": "10th (High School)",
      "12th": "12th (Intermediate)",
      diploma: "ITI / Diploma",
      graduate: "Graduation",
      postgraduate: "Post Graduation",
      phd: "Ph.D.",
      other: "Other",
    };

    const asText = (value) => {
      return value == null ? "" : String(value);
    };

    const formatLabel = (value) => {
      return asText(value)
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
    };

    const formatDate = (value) => {
      if (!value) return "";

      const date = new Date(value);

      if (Number.isNaN(date.getTime())) return "";

      return date.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    };

    // Excel columns
    worksheet.columns = [
      {
        header: "S.No.",
        key: "serial",
        width: 8,
      },
      {
        header: "Application Number",
        key: "applicationNumber",
        width: 23,
      },
      {
        header: "Name",
        key: "name",
        width: 30,
      },
      {
        header: "Phone",
        key: "phone",
        width: 18,
      },
      {
        header: "Email",
        key: "email",
        width: 35,
      },
      {
        header: "Highest Qualification",
        key: "highestQualification",
        width: 28,
      },
      {
        header: "State",
        key: "state",
        width: 22,
      },
      {
        header: "District",
        key: "district",
        width: 22,
      },
      {
        header: "Area",
        key: "area",
        width: 25,
      },
      {
        header: "Position",
        key: "position",
        width: 28,
      },
      {
        header: "Medium",
        key: "medium",
        width: 18,
      },
      {
        header: "Experience",
        key: "experience",
        width: 18,
      },
      {
        header: "Skills",
        key: "skills",
        width: 40,
      },
      {
        header: "News Idea",
        key: "newsIdea",
        width: 60,
      },
      {
        header: "Work Link",
        key: "workLink",
        width: 40,
      },
      {
        header: "Status",
        key: "status",
        width: 18,
      },
      {
        header: "Applied Date (IST)",
        key: "createdAt",
        width: 28,
      },
    ];

    // Add all application records
    applications.forEach((item, index) => {
      const qualification = asText(
        item.highestQualification
      );

      const qualificationLabel =
        Object.hasOwn(qualificationNames, qualification)
          ? qualificationNames[qualification]
          : qualification;

      worksheet.addRow({
        serial: index + 1,

        applicationNumber: asText(
          item.applicationNumber || item._id
        ),

        name: asText(item.name),

        phone: asText(item.phone),

        email: asText(item.email),

        highestQualification: qualificationLabel,

        state: asText(item.state),

        district: asText(item.district),

        area: asText(item.area),

        position: formatLabel(item.position),

        medium: formatLabel(item.medium),

        experience: formatLabel(item.experience),

        skills: Array.isArray(item.skills)
          ? item.skills.map(formatLabel).join(", ")
          : "",

        newsIdea: asText(item.newsIdea),

        workLink: asText(item.workLink),

        status: formatLabel(item.status || "pending"),

        createdAt: formatDate(item.createdAt),
      });
    });

    // Preserve phone and application numbers as text
    worksheet.getColumn("phone").numFmt = "@";

    worksheet.getColumn("applicationNumber").numFmt = "@";

    // Header design
    const headerRow = worksheet.getRow(1);

    headerRow.height = 35;

    headerRow.font = {
      bold: true,
      size: 11,
      color: {
        argb: "FFFFFFFF",
      },
    };

    headerRow.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: {
        argb: "FF20242E",
      },
    };

    headerRow.alignment = {
      vertical: "middle",
      horizontal: "center",
      wrapText: true,
    };

// Set default row height
worksheet.properties.defaultRowHeight = 24;

// Format all application rows
worksheet.eachRow((row, rowNumber) => {
  if (rowNumber === 1) return;

  // Fixed row height
  row.height = 24;

  // Prevent automatic text wrapping
  row.alignment = {
    vertical: "middle",
    horizontal: "left",
    wrapText: false,
  };

  row.font = {
    name: "Calibri",
    size: 11,
    color: {
      argb: "FF1F2937",
    },
  };

  // Alternate row background colors
  row.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: {
      argb:
        rowNumber % 2 === 0
          ? "FFF2F4F7"
          : "FFFFFFFF",
    },
  };

  // Add cell borders
  row.eachCell(
    { includeEmpty: true },
    (cell) => {
      cell.border = {
        bottom: {
          style: "thin",
          color: {
            argb: "FFE2E8F0",
          },
        },
      };
    }
  );

  // Center serial number
  row.getCell("serial").alignment = {
    vertical: "middle",
    horizontal: "center",
  };

  // Highlight application status
  const statusCell = row.getCell("status");

  const status = String(
    statusCell.value || ""
  ).toLowerCase();

  const statusColors = {
    pending: {
      bg: "FFFEF3C7",
      text: "FF92400E",
    },

    reviewing: {
      bg: "FFE0F2FE",
      text: "FF075985",
    },

    shortlisted: {
      bg: "FFE0E7FF",
      text: "FF3730A3",
    },

    selected: {
      bg: "FFDCFCE7",
      text: "FF166534",
    },

    rejected: {
      bg: "FFFEE2E2",
      text: "FF991B1B",
    },
  };

  const colors = statusColors[status];

  if (colors) {
    statusCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: {
        argb: colors.bg,
      },
    };

    statusCell.font = {
      bold: true,
      size: 11,
      color: {
        argb: colors.text,
      },
    };
  }

  statusCell.alignment = {
    vertical: "middle",
    horizontal: "center",
    wrapText: false,
  };
});

worksheet.views = [
  {
    state: "frozen",
    xSplit: 3,
    ySplit: 1,
  },
];

    // Enable Excel filters
    worksheet.autoFilter = {
      from: "A1",
      to: `Q${Math.max(1, worksheet.rowCount)}`,
    };

    // Generate Excel file
    const buffer = await workbook.xlsx.writeBuffer();

    const date = new Date()
      .toISOString()
      .slice(0, 10);

    const filename =
      `Bharat19Express-Career-Applications-${date}.xlsx`;

    res.set({
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",

      "Content-Disposition":
        `attachment; filename="${filename}"`,

      "Cache-Control": "private, no-store",
    });

    return res.status(200).send(
      Buffer.from(buffer)
    );

  } catch (error) {
    console.error(
      "Career Applications Export Error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message: "Failed to export career applications",
    });
  }
});


// Get application details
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


// Get applicant photograph
router.get("/applications/:id/photo", async (req, res) => {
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
      .select("+profileImage");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Career application not found",
      });
    }

    if (
      !application.profileImage ||
      !application.profileImage.length
    ) {
      return res.status(404).json({
        success: false,
        message: "Applicant photograph not available",
      });
    }

    const imageBuffer = Buffer.from(
      application.profileImage
    );

    res.set({
      "Content-Type": "image/jpeg",

      "Cache-Control": "private, no-store",

      "Content-Disposition":
        `inline; filename="${id}.jpg"`,

      "X-Content-Type-Options": "nosniff",

      "Content-Length": imageBuffer.length,
    });

    return res.status(200).send(imageBuffer);

  } catch (error) {
    console.error(
      "Get Career Application Photo Error:",
      error.name
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch applicant photograph",
    });
  }
});


// Update application status and applicant note
router.patch("/applications/:id/status", async (req, res) => {
  try {
    const { id } = req.params;

    const status = req.body?.status;

    const rawNote = req.body?.statusNote;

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

    // Validate note type
    if (
      rawNote !== undefined &&
      typeof rawNote !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid note",
      });
    }

    const statusNote =
      typeof rawNote === "string"
        ? rawNote.trim()
        : "";

    // Validate note length
    if (statusNote.length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Note cannot exceed 1000 characters",
      });
    }

    // Save status and note together
    const application =
      await CareerApplication.findByIdAndUpdate(
        id,
        {
          $set: {
            status,
            statusNote,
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

      message:
        "Application status and note updated successfully",

      data: application,
    });

  } catch (error) {
    console.error(
      "Update Career Application Status Error:",
      error.name
    );

    return res.status(500).json({
      success: false,

      message:
        "Failed to update application status",
    });
  }
});

export default router;