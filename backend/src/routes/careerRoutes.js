import express from "express";
import rateLimit from "express-rate-limit";
import multer from "multer";
import sharp from "sharp";

import {
  getAllStates,
  getDistricts,
} from "india-state-district";

import CareerApplication from "../models/CareerApplication.js";

import {
  validateCareerApplication,
} from "../utils/careerValidation.js";

import {
  newApplicationNumber,
  trackingFilter,
  publicData,
} from "../utils/careerTracking.js";

const router = express.Router();

const indianStates = getAllStates();

router.use((req, res, next) => {
  res.set("Cache-Control", "private, no-store");
  next();
});

const applicationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  max: 5,

  standardHeaders: true,

  legacyHeaders: false,

  message: {
    success: false,
    message:
      "बहुत अधिक आवेदन प्रयास। कृपया 15 मिनट बाद पुनः प्रयास करें।",
  },
});

const trackingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  max: 15,

  standardHeaders: true,

  legacyHeaders: false,

  message: {
    success: false,
    message:
      "बहुत अधिक प्रयास। कृपया 15 मिनट बाद पुनः प्रयास करें।",
  },
});

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 2 * 1024 * 1024,
    files: 1,
    fields: 1,
    fieldSize: 24 * 1024,
    parts: 4,
  },

  fileFilter: (req, file, callback) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      return callback(
        new Error("Invalid photograph format")
      );
    }

    callback(null, true);
  },
});


const uploadProfileImage = (req, res, next) => {
  if (!req.is("multipart/form-data")) {
    return res.status(415).json({
      success: false,
      message: "कृपया फोटो सहित आवेदन भेजें।",
    });
  }

  upload.single("profileImage")(req, res, (error) => {
    if (error) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          success: false,
          message: "फोटो का आकार अधिकतम 2 MB होना चाहिए।",
        });
      }

      return res.status(400).json({
        success: false,
        message:
          "कृपया सही JPG, PNG या WebP फोटो अपलोड करें।",
      });
    }

    next();
  });
};

router.post(
  "/applications",

  applicationLimiter,

  uploadProfileImage,

  async (req, res) => {
    try {
      let applicationData;

      // Parse application JSON from FormData
      try {
        applicationData = JSON.parse(
          req.body?.application || ""
        );
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: "आवेदन की जानकारी सही नहीं है।",
        });
      }

      // Validate application fields
      const result =
        validateCareerApplication(applicationData);

      if (result.error) {
        return res.status(400).json({
          success: false,
          message: result.error,
        });
      }

      // Check whether phone or email already exists
const existingApplication = await CareerApplication.exists({
  $or: [
    { phone: result.data.phone },
    { email: result.data.email },
  ],
});

if (existingApplication) {
  return res.status(409).json({
    success: false,
    message:
      "इस मोबाइल नंबर या ईमेल आईडी से पहले ही आवेदन किया जा चुका है।",
  });
}

      // Validate selected state
      const selectedState = indianStates.find(
        (state) => state.name === result.data.state
      );

      if (!selectedState) {
        return res.status(400).json({
          success: false,
          message: "कृपया सही राज्य का चयन करें।",
        });
      }

      // Validate district according to state
      const districts = getDistricts(
        selectedState.code
      );

      if (!districts.includes(result.data.district)) {
        return res.status(400).json({
          success: false,
          message:
            "कृपया चयनित राज्य का सही जनपद चुनें।",
        });
      }

      // Passport photograph required
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message:
            "कृपया पासपोर्ट साइज फोटो अपलोड करें।",
        });
      }

      let processedPhoto;

      // Validate and resize photograph
      try {
        const image = sharp(req.file.buffer, {
          limitInputPixels: 16000000,
          failOn: "error",
        });

        const metadata = await image.metadata();

        const allowedFormats = [
          "jpeg",
          "png",
          "webp",
        ];

        if (
          !allowedFormats.includes(metadata.format) ||
          (metadata.pages || 1) !== 1 ||
          !metadata.width ||
          !metadata.height ||
          metadata.width < 100 ||
          metadata.height < 100
        ) {
          throw new Error("Invalid image");
        }

        // Convert to passport-size JPEG
        processedPhoto = await image

          .rotate()

          .resize(350, 450, {
            fit: "contain",

            background: "#ffffff",
          })

          .flatten({
            background: "#ffffff",
          })

          .jpeg({
            quality: 85,
          })

          .toBuffer();

      } catch (error) {
        return res.status(400).json({
          success: false,

          message:
            "कृपया सही JPG, PNG या WebP फोटो चुनें। फोटो कम से कम 100 × 100 पिक्सेल होनी चाहिए।",
        });
      }

      // Generate application reference number
      const applicationNumber =
        newApplicationNumber();

      // Save application in MongoDB
      const application = await CareerApplication.create({
        ...result.data,

        applicationNumber,

        profileImage: processedPhoto,

        hasPhoto: true,

        status: "pending",

        consentAt: new Date(),
      });

      // Successful application response
      return res.status(201).json({
        success: true,

        message:
          "आपका आवेदन सफलतापूर्वक प्राप्त हो गया है।",

        applicationId: application.applicationNumber,

        applicationNumber: application.applicationNumber,

        status: application.status,
      });

    } catch (error) {
      console.error(
        "Career Application Save Error:",
        error.name
      );

      return res.status(500).json({
        success: false,

        message:
          "आवेदन जमा नहीं हो सका। कृपया बाद में पुनः प्रयास करें।",
      });
    }
  }
);

// router.post(
//   "/track",

//   trackingLimiter,

//   async (req, res) => {
//     try {
//       const {
//         applicationNumber,
//         phone,
//       } = req.body || {};

//       // Validate application number and mobile number
//       const filter = trackingFilter(
//         applicationNumber,
//         phone
//       );

//       if (!filter) {
//         return res.status(400).json({
//           success: false,

//           message:
//             "कृपया सही आवेदन संख्या और पंजीकृत मोबाइल नंबर दर्ज करें।",
//         });
//       }

//       // Find matching application
//       const application = await CareerApplication
//         .findOne(filter)
//         .select(
//           "applicationNumber status position createdAt updatedAt"
//         )
//         .lean();

//       if (!application) {
//         return res.status(404).json({
//           success: false,

//           message:
//             "आवेदन नहीं मिला। कृपया आवेदन संख्या और मोबाइल नंबर जांचें।",
//         });
//       }

//       // Return only public tracking information
//       return res.status(200).json({
//         success: true,

//         message:
//           "आवेदन की स्थिति सफलतापूर्वक प्राप्त हुई।",

//         data: [
//           publicData(application),
//         ],
//       });

//     } catch (error) {
//       console.error(
//         "Career Tracking Error:",
//         error.name
//       );

//       return res.status(500).json({
//         success: false,

//         message:
//           "आवेदन की स्थिति प्राप्त नहीं हो सकी। कृपया पुनः प्रयास करें।",
//       });
//     }
//   }
// );


router.post(
  "/track",

  trackingLimiter,

  async (req, res) => {
    try {
      const {
        applicationNumber,
        phone,
      } = req.body || {};

      // Validate application number and mobile number
      const filter = trackingFilter(
        applicationNumber,
        phone
      );

      if (!filter) {
        return res.status(400).json({
          success: false,

          message:
            "कृपया सही आवेदन संख्या और पंजीकृत मोबाइल नंबर दर्ज करें।",
        });
      }

      // Find matching application
      const application = await CareerApplication
        .findOne(filter)
        .select(
          "applicationNumber status statusNote position createdAt updatedAt"
        )
        .lean();

      if (!application) {
        return res.status(404).json({
          success: false,

          message:
            "आवेदन नहीं मिला। कृपया आवेदन संख्या और मोबाइल नंबर जांचें।",
        });
      }

      // Return only permitted public information
      return res.status(200).json({
        success: true,

        message:
          "आवेदन की स्थिति सफलतापूर्वक प्राप्त हुई।",

        data: [
          {
            ...publicData(application),

            statusNote:
              typeof application.statusNote === "string"
                ? application.statusNote
                : "",
          },
        ],
      });

    } catch (error) {
      console.error(
        "Career Tracking Error:",
        error.name
      );

      return res.status(500).json({
        success: false,

        message:
          "आवेदन की स्थिति प्राप्त नहीं हो सकी। कृपया पुनः प्रयास करें।",
      });
    }
  }
);

export default router;