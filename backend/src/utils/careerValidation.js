// export const POSITIONS = [
//   "state-bureau-chief",
//   "division-incharge",
//   "district-bureau-chief",
//   "district-reporter",
//   "tehsil-reporter",
//   "block-reporter",
//   "rural-reporter",
//   "video-reporter",
//   "freelance-writer",
//   "photojournalist",
//   "stringer",
//   "anchor",
//   "cameraman",
// ];

// export const MEDIA = ["channel", "magazine", "both"];
// export const EXPERIENCE = ["fresher", "experienced"];
// export const SKILLS = ["reporting", "writing", "interview", "photography", "videography"];

// export function validateCareerApplication(input) {

//   if (!input || typeof input !== "object" || Array.isArray(input)) {
//     return { error: "कृपया आवेदन की सही जानकारी भेजें।" };
//   }

//   const field = (key) => typeof input[key] === "string" ? input[key].trim() : "";
//   const name = field("name");
//   const phone = field("phone").replace(/[\s()-]/g, "").replace(/^\+91/, "");
//   const state = field("state");
//   const district = field("district");
//   const area = field("area");
//   const position = field("position");
//   const medium = field("medium");
//   const experience = field("experience");
//   const newsIdea = field("newsIdea");
//   const workLink = field("workLink");
//   const skills = Array.isArray(input.skills) ? [...new Set(input.skills)] : [];

//   if (name.length < 2 || name.length > 100) return { error: "कृपया सही नाम दर्ज करें।" };
//   if (!/^[6-9]\d{9}$/.test(phone)) return { error: "कृपया सही 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।" };
//   if (!state || state.length > 80 || !district || district.length > 80 || !area || area.length > 100) {
//     return { error: "कृपया राज्य, जनपद और कार्यक्षेत्र की सही जानकारी भरें।" };
//   }
//   if (!POSITIONS.includes(position)) return { error: "कृपया सही पद चुनें।" };
//   if (!MEDIA.includes(medium)) return { error: "कृपया कार्य का माध्यम चुनें।" };
//   if (!EXPERIENCE.includes(experience)) return { error: "कृपया अनुभव चुनें।" };
//   if (!skills.length || skills.length > SKILLS.length || skills.some((skill) => !SKILLS.includes(skill))) {
//     return { error: "कृपया सही कौशल चुनें।" };
//   }
//   if (newsIdea.length < 10 || newsIdea.length > 2000) {
//     return { error: "कृपया 10 से 2000 अक्षरों में खबर का सुझाव दें।" };
//   }
//   if (input.workLink !== undefined && typeof input.workLink !== "string") {
//     return { error: "कृपया कार्य का सही लिंक दें।" };
//   }
//   if (workLink) {
//     try {
//       const url = new URL(workLink);
//       if (!["https:", "http:"].includes(url.protocol) || workLink.length > 500 || url.username || url.password) {
//         throw new Error("Invalid URL");
//       }
//     } catch {
//       return { error: "कृपया https:// या http:// से शुरू होने वाला सही लिंक दें।" };
//     }
//   }
//   if (input.consent !== true) return { error: "कृपया घोषणा एवं सहमति स्वीकार करें।" };

//   return {
//     data: {
//       name, phone, state, district, area, position, medium, experience,
//       skills, newsIdea, workLink, consent: true
//     },
//   };
// }


export const POSITIONS = [
  "state-bureau-chief",
  "division-incharge",
  "district-bureau-chief",
  "district-reporter",
  "tehsil-reporter",
  "block-reporter",
  "rural-reporter",
  "video-reporter",
  "freelance-writer",
  "photojournalist",
  "stringer",
  "anchor",
  "cameraman",
];

export const MEDIA = ["channel", "magazine", "both"];

export const EXPERIENCE = ["fresher", "experienced"];

export const SKILLS = [
  "reporting",
  "writing",
  "interview",
  "photography",
  "videography",
];

export function validateCareerApplication(input) {
  if (
    !input ||
    typeof input !== "object" ||
    Array.isArray(input)
  ) {
    return {
      error: "कृपया आवेदन की सही जानकारी भेजें।",
    };
  }

  const field = (key) =>
    typeof input[key] === "string"
      ? input[key].trim()
      : "";

  const name = field("name");

  const phone = field("phone")
    .replace(/[\s()-]/g, "")
    .replace(/^\+91/, "");

  const email = field("email").toLowerCase();

  const state = field("state");
  const district = field("district");
  const area = field("area");
  const position = field("position");
  const medium = field("medium");
  const experience = field("experience");
  const newsIdea = field("newsIdea");
  const workLink = field("workLink");

  const skills = Array.isArray(input.skills)
    ? [...new Set(input.skills)]
    : [];

  // Name validation
  if (name.length < 2 || name.length > 100) {
    return {
      error: "कृपया सही नाम दर्ज करें।",
    };
  }

  // Mobile number validation
  if (!/^[6-9]\d{9}$/.test(phone)) {
    return {
      error:
        "कृपया सही 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।",
    };
  }

  // Email validation
  if (
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return {
      error: "कृपया सही ईमेल आईडी दर्ज करें।",
    };
  }

  // Location validation
  if (
    !state ||
    state.length > 80 ||
    !district ||
    district.length > 80 ||
    !area ||
    area.length > 100
  ) {
    return {
      error:
        "कृपया राज्य, जनपद और कार्यक्षेत्र की सही जानकारी भरें।",
    };
  }

  // Position validation
  if (!POSITIONS.includes(position)) {
    return {
      error: "कृपया सही पद चुनें।",
    };
  }

  // Medium validation
  if (!MEDIA.includes(medium)) {
    return {
      error: "कृपया कार्य का माध्यम चुनें।",
    };
  }

  // Experience validation
  if (!EXPERIENCE.includes(experience)) {
    return {
      error: "कृपया अनुभव चुनें।",
    };
  }

  // Skills validation
  if (
    !skills.length ||
    skills.length > SKILLS.length ||
    skills.some((skill) => !SKILLS.includes(skill))
  ) {
    return {
      error: "कृपया सही कौशल चुनें।",
    };
  }

  // News idea validation
  if (
    newsIdea.length < 10 ||
    newsIdea.length > 2000
  ) {
    return {
      error:
        "कृपया 10 से 2000 अक्षरों में खबर का सुझाव दें।",
    };
  }

  // Work link validation
  if (
    input.workLink !== undefined &&
    typeof input.workLink !== "string"
  ) {
    return {
      error: "कृपया कार्य का सही लिंक दें।",
    };
  }

  if (workLink) {
    try {
      const url = new URL(workLink);

      if (
        !["https:", "http:"].includes(url.protocol) ||
        workLink.length > 500 ||
        url.username ||
        url.password
      ) {
        throw new Error("Invalid URL");
      }
    } catch {
      return {
        error:
          "कृपया https:// या http:// से शुरू होने वाला सही लिंक दें।",
      };
    }
  }

  // Consent validation
  if (input.consent !== true) {
    return {
      error:
        "कृपया घोषणा एवं सहमति स्वीकार करें।",
    };
  }

  // Return validated application data
  return {
    data: {
      name,
      phone,
      email,
      state,
      district,
      area,
      position,
      medium,
      experience,
      skills,
      newsIdea,
      workLink,
      consent: true,
    },
  };
}