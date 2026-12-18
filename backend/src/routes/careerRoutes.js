import express from "express";
import rateLimit from "express-rate-limit";
import CareerApplication from "../models/CareerApplication.js";
import { validateCareerApplication } from "../utils/careerValidation.js";

const router = express.Router();

const applicationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "बहुत अधिक आवेदन प्रयास। कृपया 15 मिनट बाद पुनः प्रयास करें।",
  },
});

router.post("/applications", applicationLimiter, async (req, res) => {
  res.set("Cache-Control", "no-store");

  const result = validateCareerApplication(req.body);
  if (result.error) {
    return res.status(400).json({ success: false, message: result.error });
  }

  try {
    const application = await CareerApplication.create({
      ...result.data,
      status: "pending",
      consentAt: new Date(),
    });
    return res.status(201).json({
      success: true,
      message: "आपका आवेदन प्राप्त हो गया है।",
      applicationId: application._id.toString(),
    });
  } catch (error) {
    // Do not log candidate details, phone numbers or submitted content.
    console.error("Career application save failed:", error.name);
    return res.status(500).json({
      success: false,
      message: "आवेदन जमा नहीं हो सका। कृपया बाद में पुनः प्रयास करें।",
    });
  }
});

export default router;
