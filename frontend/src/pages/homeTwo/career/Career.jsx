// import React, { useEffect, useRef, useState } from "react";
// import { getAllStates, getDistricts } from "india-state-district";
// import "./Career.css";

// const API = "https://api.bharat19express.com";

// const indianStates = [...getAllStates()].sort(
//     (a, b) => a.name.localeCompare(b.name)
// );

// const positions = [
//     ["state-bureau-chief", "स्टेट ब्यूरो चीफ", "प्रदेश स्तर"],
//     ["division-incharge", "मंडल प्रभारी", "मंडल स्तर"],
//     ["district-bureau-chief", "जिला ब्यूरो चीफ", "जनपद स्तर"],
//     ["district-reporter", "जिला संवाददाता", "जनपद स्तर"],
//     ["tehsil-reporter", "तहसील संवाददाता", "तहसील स्तर"],
//     ["block-reporter", "ब्लॉक संवाददाता", "विकासखंड स्तर"],
//     ["rural-reporter", "ग्रामीण संवाददाता", "ग्राम पंचायत स्तर"],
//     ["video-reporter", "वीडियो रिपोर्टर", "वीडियो एवं ग्राउंड रिपोर्टिंग"],
//     ["freelance-writer", "स्वतंत्र लेखक", "पत्रिका एवं विशेष लेख"],
//     ["photojournalist", "फोटो जर्नलिस्ट", "फोटोग्राफी एवं वीडियोग्राफी"],
//     ["stringer", "स्ट्रिंगर", "स्थानीय रिपोर्टिंग"],
//     ["anchor", "एंकर", "न्यूज़ प्रस्तुति"],
//     ["cameraman", "कैमरामैन", "वीडियो कवरेज"],
// ];

// const stages = [
//     ["ऑनलाइन आवेदन", "पूर्णतः निःशुल्क आवेदन करें।"],
//     ["आवेदन की समीक्षा", "जिले एवं कार्यक्षेत्र के अनुसार समीक्षा।"],
//     ["टेलीफोनिक इंटरव्यू", "लगभग 10 मिनट का इंटरव्यू।"],
//     [
//         "रिपोर्टिंग का नमूना",
//         "एक मिनट की वीडियो रिपोर्ट या 150–200 शब्दों की खबर।",
//     ],
//     ["चयन एवं प्रशिक्षण", "दस्तावेज सत्यापन और ऑनलाइन प्रशिक्षण।"],
//     ["नियुक्ति एवं कार्य आवंटन", "लिखित अनुबंध और अधिकृत नियुक्ति पत्र।"],
//     ["कार्य की समीक्षा", "एक महीने के कार्य की समीक्षा।"],
// ];

// const skills = [
//     ["reporting", "रिपोर्टिंग"],
//     ["writing", "लेखन"],
//     ["interview", "इंटरव्यू"],
//     ["photography", "फोटोग्राफी"],
//     ["videography", "वीडियोग्राफी"],
// ];

// const statusLabels = {
//     pending: "आवेदन प्राप्त",
//     reviewing: "समीक्षा जारी",
//     shortlisted: "शॉर्टलिस्ट किया गया",
//     selected: "चयनित",
//     rejected: "चयन नहीं हुआ",
// };

// const statusMessages = {
//     pending: "आपका आवेदन सफलतापूर्वक प्राप्त हुआ है।",
//     reviewing: "हमारी टीम आपके आवेदन की समीक्षा कर रही है।",
//     shortlisted: "आपको अगले चरण के लिए शॉर्टलिस्ट किया गया है।",
//     selected: "बधाई हो! आपका चयन हो गया है। हमारी टीम आपसे संपर्क करेगी।",
//     rejected: "इस चयन प्रक्रिया में आपका चयन नहीं हो सका है।",
// };

// const blankForm = {
//     name: "",
//     phone: "",
//     state: "",
//     district: "",
//     area: "",
//     position: "",
//     medium: "",
//     experience: "",
//     skills: [],
//     newsIdea: "",
//     workLink: "",
//     consent: false,
// };

// const normalizePhone = (value) =>
//     value
//         .trim()
//         .replace(/[\s()-]/g, "")
//         .replace(/^\+91/, "");

// const formatDate = (date) => {
//     if (!date) return "-";

//     const value = new Date(date);

//     if (Number.isNaN(value.getTime())) return "-";

//     return value.toLocaleString("hi-IN", {
//         timeZone: "Asia/Kolkata",
//         day: "2-digit",
//         month: "long",
//         year: "numeric",
//         hour: "2-digit",
//         minute: "2-digit",
//         hour12: true,
//     });
// };

// export default function Career({ apiBase = API }) {
//     const baseURL = apiBase.replace(/\/+$/, "");

//     const [form, setForm] = useState(blankForm);

//     const [submitting, setSubmitting] = useState(false);
//     const [error, setError] = useState("");
//     const [receipt, setReceipt] = useState("");

//     // Passport photo
//     const [photo, setPhoto] = useState(null);
//     const [photoPreview, setPhotoPreview] = useState("");
//     const [photoError, setPhotoError] = useState("");

//     // Application tracking
//     const [trackNumber, setTrackNumber] = useState("");
//     const [trackPhone, setTrackPhone] = useState("");
//     const [trackLoading, setTrackLoading] = useState(false);
//     const [trackError, setTrackError] = useState("");
//     const [trackResult, setTrackResult] = useState(null);

//     const formSection = useRef(null);
//     const trackSection = useRef(null);

//     const submitLock = useRef(false);
//     const trackLock = useRef(false);

//     // Selected state
//     const selectedState = indianStates.find(
//         (state) => state.name === form.state
//     );

//     // Load districts according to selected state
//     const districts = selectedState
//         ? [...new Set(getDistricts(selectedState.code))].sort(
//             (a, b) => a.localeCompare(b)
//         )
//         : [];

//     // Generate photograph preview
//     useEffect(() => {
//         if (!photo) {
//             setPhotoPreview("");
//             return;
//         }

//         const imageUrl = URL.createObjectURL(photo);

//         setPhotoPreview(imageUrl);

//         return () => URL.revokeObjectURL(imageUrl);
//     }, [photo]);

//     // Update form fields
//     const update = (event) => {
//         const { name, type, checked, value } = event.target;

//         setForm((old) => ({
//             ...old,
//             [name]: type === "checkbox" ? checked : value,

//             // Reset district when state changes
//             ...(name === "state" && {
//                 district: "",
//             }),
//         }));
//     };

//     // Select skills
//     const toggleSkill = (value) => {
//         setForm((old) => ({
//             ...old,

//             skills: old.skills.includes(value)
//                 ? old.skills.filter((skill) => skill !== value)
//                 : [...old.skills, value],
//         }));
//     };

//     // Select passport-size photograph
//     const selectPhoto = (event) => {
//         const file = event.target.files?.[0];

//         setPhotoError("");
//         setPhoto(null);

//         if (!file) return;

//         const allowedTypes = [
//             "image/jpeg",
//             "image/png",
//             "image/webp",
//         ];

//         if (!allowedTypes.includes(file.type)) {
//             setPhotoError(
//                 "कृपया JPG, PNG या WebP फॉर्मेट में फोटो चुनें।"
//             );

//             event.target.value = "";
//             return;
//         }

//         if (file.size > 2 * 1024 * 1024) {
//             setPhotoError(
//                 "फोटो का आकार अधिकतम 2 MB होना चाहिए।"
//             );

//             event.target.value = "";
//             return;
//         }

//         setPhoto(file);
//     };

//     // Scroll to application form
//     const goToForm = (position) => {
//         if (submitLock.current) return;

//         if (position) {
//             setForm((old) => ({
//                 ...old,
//                 position,
//             }));

//             setReceipt("");
//         }

//         formSection.current?.scrollIntoView({
//             behavior: "smooth",
//             block: "start",
//         });
//     };

//     // Scroll to status tracking section
//     const goToTrack = () => {
//         trackSection.current?.scrollIntoView({
//             behavior: "smooth",
//             block: "start",
//         });
//     };

//     // Submit application
//     const submit = async (event) => {
//         event.preventDefault();

//         if (submitLock.current) return;

//         setError("");
//         setPhotoError("");

//         const phone = normalizePhone(form.phone);

//         // Validate name
//         if (form.name.trim().length < 2) {
//             setError("कृपया अपना पूरा नाम दर्ज करें।");
//             return;
//         }

//         // Validate mobile number
//         if (!/^[6-9]\d{9}$/.test(phone)) {
//             setError(
//                 "कृपया सही 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।"
//             );
//             return;
//         }

//         // Validate state
//         if (!selectedState) {
//             setError("कृपया सही राज्य का चयन करें।");
//             return;
//         }

//         // Validate district
//         if (
//             !form.district ||
//             !districts.includes(form.district)
//         ) {
//             setError("कृपया सही जनपद का चयन करें।");
//             return;
//         }

//         // Validate passport photograph
//         if (!photo) {
//             setPhotoError("कृपया पासपोर्ट साइज फोटो अपलोड करें।");
//             setError("पासपोर्ट साइज फोटो अपलोड करना अनिवार्य है।");
//             return;
//         }

//         // Validate skills
//         if (form.skills.length === 0) {
//             setError("कृपया कम से कम एक कौशल चुनें।");
//             return;
//         }

//         // Validate news idea
//         if (form.newsIdea.trim().length < 10) {
//             setError("कृपया खबर का पूरा सुझाव दर्ज करें।");
//             return;
//         }

//         // Validate consent
//         if (!form.consent) {
//             setError("कृपया घोषणा एवं सहमति स्वीकार करें।");
//             return;
//         }

//         // Lock only after completing validation
//         submitLock.current = true;
//         setSubmitting(true);

//         try {
//             const formData = new FormData();

//             formData.append(
//                 "application",
//                 JSON.stringify({
//                     ...form,
//                     name: form.name.trim(),
//                     phone,
//                     area: form.area.trim(),
//                     newsIdea: form.newsIdea.trim(),
//                     workLink: form.workLink.trim(),
//                 })
//             );

//             formData.append("profileImage", photo);

//             const response = await fetch(
//                 `${baseURL}/api/careers/applications`,
//                 {
//                     method: "POST",
//                     body: formData,
//                 }
//             );

//             const result = await response
//                 .json()
//                 .catch(() => null);

//             const applicationNumber =
//                 result?.applicationNumber ||
//                 result?.applicationId;

//             if (
//                 !response.ok ||
//                 !result?.success ||
//                 !applicationNumber
//             ) {
//                 throw new Error(
//                     result?.message ||
//                     "आवेदन जमा नहीं हो सका। पुनः प्रयास करें।"
//                 );
//             }

//             // Show application receipt
//             setReceipt(applicationNumber);

//             // Automatically fill tracking fields
//             setTrackNumber(applicationNumber);
//             setTrackPhone(phone);
//             setTrackResult(null);
//             setTrackError("");

//             // Reset form
//             setForm({
//                 ...blankForm,
//                 skills: [],
//             });

//             setPhoto(null);
//             setPhotoPreview("");
//             setPhotoError("");

//         } catch (err) {
//             setError(
//                 err.message ||
//                 "नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।"
//             );
//         } finally {
//             submitLock.current = false;
//             setSubmitting(false);
//         }
//     };

//     // Track application without OTP
//     const trackApplication = async (event) => {
//         event.preventDefault();

//         if (trackLock.current) return;

//         setTrackError("");
//         setTrackResult(null);

//         const applicationNumber = trackNumber.trim();
//         const phone = normalizePhone(trackPhone);

//         if (!applicationNumber) {
//             setTrackError("कृपया आवेदन संख्या दर्ज करें।");
//             return;
//         }

//         // Support new reference numbers and old MongoDB IDs
//         const validReference =
//             /^B19-[A-F0-9]{32}$/i.test(applicationNumber) ||
//             /^[a-fA-F0-9]{24}$/.test(applicationNumber);

//         if (!validReference) {
//             setTrackError("कृपया सही आवेदन संख्या दर्ज करें।");
//             return;
//         }

//         if (!/^[6-9]\d{9}$/.test(phone)) {
//             setTrackError(
//                 "कृपया आवेदन के समय दर्ज किया गया सही मोबाइल नंबर डालें।"
//             );
//             return;
//         }

//         trackLock.current = true;
//         setTrackLoading(true);

//         try {
//             const response = await fetch(
//                 `${baseURL}/api/careers/track`,
//                 {
//                     method: "POST",

//                     headers: {
//                         "Content-Type": "application/json",
//                     },

//                     cache: "no-store",

//                     body: JSON.stringify({
//                         applicationNumber,
//                         phone,
//                     }),
//                 }
//             );

//             const result = await response
//                 .json()
//                 .catch(() => null);

//             if (!response.ok || !result?.success) {
//                 throw new Error(
//                     result?.message ||
//                     "आवेदन नहीं मिला। कृपया जानकारी जांचें।"
//                 );
//             }

//             const application = result.data?.[0];

//             if (!application) {
//                 throw new Error("आवेदन नहीं मिला।");
//             }

//             setTrackResult(application);

//         } catch (err) {
//             setTrackError(
//                 err.message ||
//                 "आवेदन की स्थिति प्राप्त नहीं हो सकी।"
//             );
//         } finally {
//             trackLock.current = false;
//             setTrackLoading(false);
//         }
//     };

//     return (
//         <main className="b19-career" lang="hi">

//             <div className="b19-career-inner">

//                 {/* Hero Section */}

//                 <header className="b19-career-hero">

//                     <div className="b19-career-hero-copy">

//                         <p className="b19-career-eyebrow">
//                             भारत 19 एक्सप्रेस · संवाददाता चयन अभियान
//                         </p>

//                         <h1>
//                             बनें अपने क्षेत्र की आवाज़
//                         </h1>

//                         <p className="b19-career-intro">
//                             अपने क्षेत्र की समस्याओं, विकास कार्यों,
//                             जनहित और सकारात्मक खबरों को प्रमुखता से उठाएं।
//                             हमारे न्यूज़ पोर्टल, YouTube चैनल,
//                             मासिक पत्रिका एवं दैनिक ई-पेपर से
//                             संवाददाता के रूप में जुड़ें।
//                         </p>

//                         <div className="b19-career-hero-actions">

//                             <button
//                                 type="button"
//                                 className="b19-career-cta"
//                                 onClick={() => goToForm()}
//                             >
//                                 ऑनलाइन आवेदन करें →
//                             </button>

//                             <button
//                                 type="button"
//                                 className="b19-career-track-cta"
//                                 onClick={goToTrack}
//                             >
//                                 आवेदन की स्थिति देखें →
//                             </button>

//                             <span className="b19-career-free">
//                                 ✓ आवेदन पूर्णतः निःशुल्क है
//                             </span>

//                         </div>

//                     </div>

//                     <div className="b19-career-hero-note">

//                         <span>आपके क्षेत्र की खबर,</span>

//                         <strong>
//                             आपकी आवाज़,
//                             <br />
//                             हमारी पहचान।
//                         </strong>

//                         <p>
//                             अनुभवी एवं नए इच्छुक अभ्यर्थी
//                             आवेदन कर सकते हैं।
//                         </p>

//                     </div>

//                 </header>

//                 {/* Available Positions */}

//                 <section
//                     className="b19-career-positions"
//                     aria-labelledby="positions-heading"
//                 >

//                     <div className="b19-career-section-head">

//                         <h2 id="positions-heading">
//                             उपलब्ध पद एवं कार्यक्षेत्र
//                         </h2>

//                         <p>
//                             अपनी रुचि और कार्यक्षेत्र के अनुसार पद चुनें।
//                         </p>

//                     </div>

//                     <div className="b19-career-position-grid">

//                         {positions.map(([id, name, area]) => (

//                             <article
//                                 className="b19-career-role"
//                                 key={id}
//                             >

//                                 <div>
//                                     <h3>{name}</h3>
//                                     <p>{area}</p>
//                                 </div>

//                                 <button
//                                     type="button"
//                                     className="b19-career-role-button"
//                                     onClick={() => goToForm(id)}
//                                     disabled={submitting}
//                                 >
//                                     आवेदन →
//                                 </button>

//                             </article>

//                         ))}

//                     </div>

//                 </section>

//                 <div className="b19-career-main-grid">

//                     {/* Selection Process */}

//                     <section className="b19-career-process">

//                         <h2>चयन प्रक्रिया</h2>

//                         <ol>

//                             {stages.map(([title, detail], index) => (

//                                 <li key={title}>

//                                     <span className="b19-career-step">
//                                         {index + 1}
//                                     </span>

//                                     <div>
//                                         <h3>{title}</h3>
//                                         <p>{detail}</p>
//                                     </div>

//                                 </li>

//                             ))}

//                         </ol>

//                     </section>

//                     {/* Application Form */}

//                     <section
//                         className="b19-career-application"
//                         ref={formSection}
//                         id="career-application"
//                     >

//                         <div className="b19-career-section-head">

//                             <h2>ऑनलाइन आवेदन फॉर्म</h2>

//                             <p>
//                                 कृपया सही जानकारी भरें।
//                                 * अनिवार्य जानकारी
//                             </p>

//                         </div>

//                         {receipt ? (

//                             /* Successful Application Receipt */

//                             <div
//                                 className="b19-career-success"
//                                 role="status"
//                             >

//                                 <div className="b19-career-success-icon">
//                                     ✓
//                                 </div>

//                                 <h3>
//                                     आपका आवेदन सफलतापूर्वक
//                                     प्राप्त हो गया है।
//                                 </h3>

//                                 <p>आपकी आवेदन संख्या:</p>

//                                 <div className="b19-career-receipt-number">
//                                     {receipt}
//                                 </div>

//                                 <p>
//                                     कृपया इस आवेदन संख्या को
//                                     सुरक्षित रखें। आवेदन की स्थिति
//                                     देखने के लिए इसकी आवश्यकता होगी।
//                                 </p>

//                                 <div className="b19-career-receipt-actions">

//                                     <button
//                                         type="button"
//                                         className="b19-career-cta"
//                                         onClick={goToTrack}
//                                     >
//                                         आवेदन की स्थिति देखें
//                                     </button>

//                                     <button
//                                         type="button"
//                                         className="b19-career-role-button"
//                                         onClick={() => setReceipt("")}
//                                     >
//                                         नया आवेदन करें
//                                     </button>

//                                 </div>

//                             </div>

//                         ) : (

//                             <form
//                                 onSubmit={submit}
//                                 className="b19-career-form"
//                             >

//                                 <fieldset disabled={submitting}>

//                                     {/* Passport Photograph */}

//                                     <div className="b19-career-photo-upload">

//                                         <div className="b19-career-photo-preview">

//                                             {photoPreview ? (

//                                                 <img
//                                                     src={photoPreview}
//                                                     alt="Passport photograph preview"
//                                                 />

//                                             ) : (

//                                                 <span>
//                                                     पासपोर्ट
//                                                     <br />
//                                                     साइज फोटो
//                                                 </span>

//                                             )}

//                                         </div>

//                                         <div className="b19-career-photo-input">

//                                             <label htmlFor="career-photo">

//                                                 पासपोर्ट साइज फोटो *

//                                             </label>

//                                             <p>
//                                                 JPG, PNG या WebP
//                                                 | अधिकतम 2 MB
//                                             </p>

//                                             <input
//                                                 id="career-photo"
//                                                 type="file"
//                                                 name="profileImage"
//                                                 accept="image/jpeg,image/png,image/webp"
//                                                 onChange={selectPhoto}
//                                                 required
//                                             />

//                                             {photoError && (

//                                                 <p
//                                                     className="b19-career-error"
//                                                     role="alert"
//                                                 >
//                                                     {photoError}
//                                                 </p>

//                                             )}

//                                         </div>

//                                     </div>

//                                     <div className="b19-career-fields">

//                                         {/* Full Name */}

//                                         <label>
//                                             पूरा नाम *

//                                             <input
//                                                 name="name"
//                                                 autoComplete="name"
//                                                 value={form.name}
//                                                 onChange={update}
//                                                 required
//                                                 minLength={2}
//                                                 maxLength={100}
//                                                 placeholder="अपना पूरा नाम दर्ज करें"
//                                             />

//                                         </label>

//                                         {/* Mobile Number */}

//                                         <label>
//                                             मोबाइल एवं WhatsApp नंबर *

//                                             <input
//                                                 name="phone"
//                                                 type="tel"
//                                                 inputMode="tel"
//                                                 autoComplete="tel"
//                                                 value={form.phone}
//                                                 onChange={update}
//                                                 required
//                                                 maxLength={18}
//                                                 placeholder="10 अंकों का मोबाइल नंबर"
//                                             />

//                                         </label>

//                                         {/* State Dropdown */}

//                                         <label>
//                                             राज्य *

//                                             <select
//                                                 name="state"
//                                                 autoComplete="address-level1"
//                                                 value={form.state}
//                                                 onChange={update}
//                                                 required
//                                             >

//                                                 <option value="">
//                                                     राज्य का चयन करें
//                                                 </option>

//                                                 {indianStates.map((state) => (

//                                                     <option
//                                                         key={state.code}
//                                                         value={state.name}
//                                                     >
//                                                         {state.name}
//                                                     </option>

//                                                 ))}

//                                             </select>

//                                         </label>

//                                         {/* District Dropdown */}

//                                         <label>
//                                             जनपद *

//                                             <select
//                                                 name="district"
//                                                 autoComplete="address-level2"
//                                                 value={form.district}
//                                                 onChange={update}
//                                                 disabled={!selectedState}
//                                                 required
//                                             >

//                                                 <option value="">

//                                                     {!form.state
//                                                         ? "पहले राज्य का चयन करें"
//                                                         : "जनपद का चयन करें"}

//                                                 </option>

//                                                 {districts.map((district) => (

//                                                     <option
//                                                         key={district}
//                                                         value={district}
//                                                     >
//                                                         {district}
//                                                     </option>

//                                                 ))}

//                                             </select>

//                                         </label>

//                                         {/* Area */}

//                                         <label>
//                                             शहर, तहसील या ब्लॉक *

//                                             <input
//                                                 name="area"
//                                                 value={form.area}
//                                                 onChange={update}
//                                                 required
//                                                 maxLength={100}
//                                                 placeholder="अपना कार्यक्षेत्र दर्ज करें"
//                                             />

//                                         </label>

//                                         {/* Position */}

//                                         <label>
//                                             पद चुनें *

//                                             <select
//                                                 name="position"
//                                                 value={form.position}
//                                                 onChange={update}
//                                                 required
//                                             >

//                                                 <option value="">
//                                                     पद का चयन करें
//                                                 </option>

//                                                 {positions.map(([id, name]) => (

//                                                     <option
//                                                         key={id}
//                                                         value={id}
//                                                     >
//                                                         {name}
//                                                     </option>

//                                                 ))}

//                                             </select>

//                                         </label>

//                                         {/* Work Medium */}

//                                         <label>
//                                             कार्य का माध्यम *

//                                             <select
//                                                 name="medium"
//                                                 value={form.medium}
//                                                 onChange={update}
//                                                 required
//                                             >

//                                                 <option value="">
//                                                     माध्यम चुनें
//                                                 </option>

//                                                 <option value="channel">
//                                                     चैनल
//                                                 </option>

//                                                 <option value="magazine">
//                                                     पत्रिका
//                                                 </option>

//                                                 <option value="both">
//                                                     दोनों
//                                                 </option>

//                                             </select>

//                                         </label>

//                                         {/* Experience */}

//                                         <label>
//                                             पत्रकारिता का अनुभव *

//                                             <select
//                                                 name="experience"
//                                                 value={form.experience}
//                                                 onChange={update}
//                                                 required
//                                             >

//                                                 <option value="">
//                                                     अनुभव चुनें
//                                                 </option>

//                                                 <option value="fresher">
//                                                     नया अभ्यर्थी
//                                                 </option>

//                                                 <option value="experienced">
//                                                     अनुभवी अभ्यर्थी
//                                                 </option>

//                                             </select>

//                                         </label>

//                                         {/* Skills */}

//                                         <div className="b19-career-full b19-career-skillset">

//                                             <span className="b19-career-field-label">
//                                                 आपके कौशल *
//                                             </span>

//                                             <div className="b19-career-skills">

//                                                 {skills.map(([id, name]) => (

//                                                     <label
//                                                         key={id}
//                                                         className="b19-career-check"
//                                                     >

//                                                         <input
//                                                             type="checkbox"
//                                                             checked={form.skills.includes(id)}
//                                                             onChange={() => toggleSkill(id)}
//                                                         />

//                                                         {name}

//                                                     </label>

//                                                 ))}

//                                             </div>

//                                         </div>

//                                         {/* News Idea */}

//                                         <label className="b19-career-full">

//                                             अपने क्षेत्र की एक प्रमुख
//                                             खबर का सुझाव *

//                                             <textarea
//                                                 name="newsIdea"
//                                                 value={form.newsIdea}
//                                                 onChange={update}
//                                                 required
//                                                 minLength={10}
//                                                 maxLength={2000}
//                                                 rows={4}
//                                                 placeholder="अपने क्षेत्र की किसी महत्वपूर्ण खबर का संक्षिप्त विवरण दें..."
//                                             />

//                                         </label>

//                                         {/* Previous Work Link */}

//                                         <label className="b19-career-full">

//                                             पूर्व में किए गए कार्य का लिंक
//                                             (वैकल्पिक)

//                                             <input
//                                                 name="workLink"
//                                                 type="url"
//                                                 value={form.workLink}
//                                                 onChange={update}
//                                                 maxLength={500}
//                                                 placeholder="https://..."
//                                             />

//                                         </label>

//                                     </div>

//                                     {/* Consent */}

//                                     <label className="b19-career-consent">

//                                         <input
//                                             name="consent"
//                                             type="checkbox"
//                                             checked={form.consent}
//                                             onChange={update}
//                                             required
//                                         />

//                                         <span>
//                                             मैं पुष्टि करता/करती हूँ कि
//                                             दी गई जानकारी सही है।
//                                             मैं आवेदन की समीक्षा एवं
//                                             चयन प्रक्रिया के लिए
//                                             भारत 19 एक्सप्रेस को
//                                             अपनी जानकारी और फोटो के उपयोग
//                                             तथा मुझसे संपर्क करने की
//                                             सहमति देता/देती हूँ।
//                                         </span>

//                                     </label>

//                                     {error && (

//                                         <p
//                                             className="b19-career-error"
//                                             role="alert"
//                                         >
//                                             {error}
//                                         </p>

//                                     )}

//                                     <button
//                                         type="submit"
//                                         className="b19-career-submit"
//                                         disabled={submitting}
//                                     >

//                                         {submitting
//                                             ? "आवेदन जमा हो रहा है..."
//                                             : "आवेदन जमा करें →"}

//                                     </button>

//                                 </fieldset>

//                             </form>

//                         )}

//                     </section>

//                 </div>

//                 {/* Application Status Tracking */}

//                 <section
//                     className="b19-career-track"
//                     id="career-track"
//                     ref={trackSection}
//                 >

//                     <div className="b19-career-section-head">

//                         <h2>
//                             आवेदन की स्थिति देखें
//                         </h2>

//                         <p>
//                             अपनी आवेदन संख्या और पंजीकृत
//                             मोबाइल नंबर दर्ज करें।
//                         </p>

//                     </div>

//                     <form
//                         onSubmit={trackApplication}
//                         className="b19-career-form"
//                     >

//                         <fieldset disabled={trackLoading}>

//                             <div className="b19-career-fields">

//                                 <label>

//                                     आवेदन संख्या *

//                                     <input
//                                         type="text"
//                                         value={trackNumber}
//                                         maxLength={40}
//                                         placeholder="अपनी आवेदन संख्या दर्ज करें"
//                                         autoComplete="off"
//                                         onChange={(e) => {
//                                             setTrackNumber(e.target.value);
//                                             setTrackResult(null);
//                                             setTrackError("");
//                                         }}
//                                         required
//                                     />

//                                 </label>

//                                 <label>

//                                     पंजीकृत मोबाइल नंबर *

//                                     <input
//                                         type="tel"
//                                         inputMode="tel"
//                                         value={trackPhone}
//                                         maxLength={18}
//                                         placeholder="10 अंकों का मोबाइल नंबर"
//                                         onChange={(e) => {
//                                             setTrackPhone(e.target.value);
//                                             setTrackResult(null);
//                                             setTrackError("");
//                                         }}
//                                         required
//                                     />

//                                 </label>

//                             </div>

//                             {trackError && (

//                                 <p
//                                     className="b19-career-error b19-career-track-error"
//                                     role="alert"
//                                 >
//                                     {trackError}
//                                 </p>

//                             )}

//                             <button
//                                 type="submit"
//                                 className="b19-career-submit b19-career-track-button"
//                                 disabled={trackLoading}
//                             >

//                                 {trackLoading
//                                     ? "स्थिति प्राप्त हो रही है..."
//                                     : "आवेदन की स्थिति जांचें →"}

//                             </button>

//                         </fieldset>

//                     </form>

//                     {/* Application Tracking Result */}

//                     {trackResult && (

//                         <div
//                             className="b19-career-track-result"
//                             role="status"
//                         >

//                             <div className="b19-career-track-result-header">

//                                 <h3>आपके आवेदन का विवरण</h3>

//                                 <span
//                                     className={`b19-career-status ${
//                                         statusLabels[trackResult.status]
//                                             ? trackResult.status
//                                             : "unknown"
//                                     }`}
//                                 >

//                                     {statusLabels[trackResult.status] ||
//                                         "स्थिति उपलब्ध नहीं है"}

//                                 </span>

//                             </div>

//                             <div className="b19-career-result-grid">

//                                 <div>

//                                     <span>आवेदन संख्या</span>

//                                     <strong>
//                                         {trackResult.applicationNumber}
//                                     </strong>

//                                 </div>

//                                 <div>

//                                     <span>आवेदित पद</span>

//                                     <strong>

//                                         {positions.find(
//                                             ([id]) =>
//                                                 id === trackResult.position
//                                         )?.[1] ||
//                                             trackResult.position ||
//                                             "-"}

//                                     </strong>

//                                 </div>

//                                 <div>

//                                     <span>आवेदन की तारीख</span>

//                                     <strong>
//                                         {formatDate(trackResult.appliedAt)}
//                                     </strong>

//                                 </div>

//                                 <div>

//                                     <span>अंतिम अपडेट</span>

//                                     <strong>
//                                         {formatDate(trackResult.updatedAt)}
//                                     </strong>

//                                 </div>

//                             </div>

//                             <p className="b19-career-status-message">

//                                 {statusMessages[trackResult.status] ||
//                                     "कृपया बाद में पुनः प्रयास करें।"}

//                             </p>

//                         </div>

//                     )}

//                 </section>

//             </div>

//         </main>
//     );
// }


import React, { useEffect, useRef, useState } from "react";
import { getAllStates, getDistricts } from "india-state-district";
import { Mic, Building2, NotebookPen, Radio, Tv, Video, LockKeyhole, ExternalLink, FilePenLine, Search, Camera, Menu, X, CheckCircle2, Copy } from "lucide-react";
import heroImage from "./assets/career-hero.webp";
import "./Career.css";

const API = "https://api.bharat19express.com";
const positions = [
  ["state-bureau-chief", "स्टेट ब्यूरो चीफ"], ["division-incharge", "मंडल प्रभारी"],
  ["district-bureau-chief", "जिला ब्यूरो चीफ"], ["district-reporter", "जिला संवाददाता"],
  ["tehsil-reporter", "तहसील संवाददाता"], ["block-reporter", "ब्लॉक संवाददाता"],
  ["rural-reporter", "ग्रामीण संवाददाता"], ["video-reporter", "वीडियो रिपोर्टर"],
  ["freelance-writer", "स्वतंत्र लेखक"], ["photojournalist", "फोटो जर्नलिस्ट"],
  ["stringer", "स्ट्रिंगर"], ["anchor", "एंकर"], ["cameraman", "कैमरामैन"],
];
const positionLabels = Object.fromEntries(positions);
const cards = [
  ["संवाददाता", Mic, "district-reporter"], ["ब्यूरो चीफ", Building2, "district-bureau-chief"],
  ["रिपोर्टर", NotebookPen, "video-reporter"], ["स्ट्रिंगर", Radio, "stringer"],
  ["एंकर", Tv, "anchor"], ["कैमरामैन", Video, "cameraman"],
];
const stages = [
  ["पद चुनें", "अपनी रुचि और अनुभव के अनुसार भूमिका देखें।"],
  ["आवेदन भेजें", "इसी पोर्टल पर अपना आवेदन फ़ॉर्म भरें।"],
  ["आवेदन की समीक्षा", "टीम आपके क्षेत्र, अनुभव और काम के नमूने देखेगी।"],
  ["आगे की बातचीत", "शॉर्टलिस्ट होने पर साक्षात्कार और अगले चरण पर चर्चा होगी।"],
];
const skills = [
  ["reporting","रिपोर्टिंग"], ["writing","लेखन"], ["interview","इंटरव्यू"],
  ["photography","फोटोग्राफी"], ["videography","वीडियोग्राफी"],
];
const statusLabels = {
  pending:"आवेदन प्राप्त", reviewing:"समीक्षा जारी", shortlisted:"शॉर्टलिस्टेड",
  selected:"चयनित", rejected:"चयन नहीं हुआ",
};
const statusMessages = {
  pending:"आपका आवेदन प्राप्त हो गया है। समीक्षा की प्रतीक्षा करें।",
  reviewing:"आपकी जानकारी की समीक्षा की जा रही है।",
  shortlisted:"आप अगले चरण के लिए शॉर्टलिस्ट किए गए हैं। टीम के संपर्क की प्रतीक्षा करें।",
  selected:"आपका आवेदन चयनित है। आगे की जानकारी के लिए टीम के संपर्क की प्रतीक्षा करें।",
  rejected:"इस चयन प्रक्रिया में आपका आवेदन चयनित नहीं हुआ।",
};
const blank = { name:"", phone:"", state:"", district:"", area:"", position:"", medium:"", experience:"", skills:[], newsIdea:"", workLink:"", consent:false };
const indianStates = [...getAllStates()].sort((a,b)=>a.name.localeCompare(b.name));
const normalizePhone = value => value.trim().replace(/[\s()-]/g,"").replace(/^\+91/,"");
const dateText = value => {
  if(!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString("hi-IN",{
    timeZone:"Asia/Kolkata",day:"numeric",month:"long",year:"numeric",
    hour:"2-digit",minute:"2-digit",hour12:true
  });
};

export default function Career({ apiBase=API, adminUrl="https://admin.bharat19express.com" }) {
  const api = apiBase.replace(/\/+$/, "");
  const endpoint = api + "/api/careers";
  const [settings,setSettings] = useState(null);
  const [menu,setMenu] = useState(false);
  const [activeNav,setActiveNav] = useState("career-home");
  const [form,setForm] = useState(blank);
  const [photo,setPhoto] = useState(null);
  const [photoPreview,setPhotoPreview] = useState("");
  const [photoError,setPhotoError] = useState("");
  const [submitting,setSubmitting] = useState(false);
  const [receipt,setReceipt] = useState("");
  const [error,setError] = useState("");
  const [copyMessage,setCopyMessage] = useState("");
  const submitLock = useRef(false);
  const [trackNumber,setTrackNumber] = useState("");
  const [trackPhone,setTrackPhone] = useState("");
  const [trackLoading,setTrackLoading] = useState(false);
  const [trackError,setTrackError] = useState("");
  const [results,setResults] = useState(null);
  const trackLock = useRef(false);
  const selectedState = indianStates.find(s=>s.name===form.state);
  const districts = selectedState ? [...new Set(getDistricts(selectedState.code))].sort((a,b)=>a.localeCompare(b)) : [];

  useEffect(()=>{
    const controller = new AbortController();
    fetch(api + "/api/site-settings",{signal:controller.signal}).then(r=>r.json()).then(r=>{if(r.success) setSettings(r.data);}).catch(()=>{});
    return ()=>controller.abort();
  },[api]);
  useEffect(()=>{
    if (!photo) {setPhotoPreview("");return;}
    const url = URL.createObjectURL(photo);
    setPhotoPreview(url);
    return ()=>URL.revokeObjectURL(url);
  },[photo]);

  const go = id => {setMenu(false);setActiveNav(id); document.getElementById(id)?.scrollIntoView({behavior:"smooth",block:"start"});};
  const apply = position => {
    if (submitLock.current) return;
    if (position) {setForm(old=>({...old,position}));setReceipt("");}
    go("career-application");
  };
  const update = e => {
    const {name,value,type,checked} = e.target;
    setForm(old=>({...old,[name]:type==="checkbox"?checked:value,...(name==="state"?{district:""}:{})}));
  };
  const toggleSkill = value => setForm(old=>({...old,skills:old.skills.includes(value)?old.skills.filter(s=>s!==value):[...old.skills,value]}));
  const selectPhoto = e => {
    setPhotoError("");
    setPhoto(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg","image/png","image/webp"].includes(file.type) || file.size>2*1024*1024){
      setPhoto(null);e.target.value="";setPhotoError("JPG, PNG या WebP फोटो चुनें (अधिकतम 2 MB)।");return;
    }
    setPhoto(file);
  };
  const jsonRequest = async (path, body) => {
    const response=await fetch(endpoint+path,{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify(body)});
    const result=await response.json().catch(()=>null);
    if(!response.ok||!result?.success)throw new Error(result?.message||"अनुरोध पूरा नहीं हो सका।");
    return result;
  };
  const submit = async e => {
    e.preventDefault();if(submitLock.current)return;
    setError("");setCopyMessage("");
    const phone=normalizePhone(form.phone);
    if(form.name.trim().length < 2) return setError("कृपया अपना पूरा नाम दर्ज करें।");
    if(!/^[6-9]\d{9}$/.test(phone)) return setError("सही 10 अंकों का मोबाइल नंबर दर्ज करें।");
    if(!selectedState||!districts.includes(form.district)) return setError("सही राज्य और जिला चुनें।");
    if(!photo)return setError("पासपोर्ट साइज फोटो लगाएं।");
    if(!form.skills.length)return setError("कम से कम एक कौशल चुनें।");
    if(form.newsIdea.trim().length < 10)return setError("कृपया खबर का पूरा सुझाव दर्ज करें।");
    if(!form.consent)return setError("घोषणा एवं सहमति स्वीकार करें।");
    submitLock.current=true;setSubmitting(true);
    try {
      const data=new FormData();
      data.append("application",JSON.stringify({...form,phone}));
      data.append("profileImage",photo);
      const response=await fetch(endpoint+"/applications",{method:"POST",body:data});
      const result=await response.json().catch(()=>null);
      if(!response.ok||!result?.success||!(result.applicationNumber||result.applicationId))throw new Error(result?.message||"आवेदन जमा नहीं हो सका।");
      setReceipt(result.applicationNumber||result.applicationId);
      setTrackNumber(result.applicationNumber||result.applicationId);
      setTrackPhone(phone);setResults(null);setTrackError("");
      setForm({...blank,skills:[]});setPhoto(null);setPhotoError("");
      requestAnimationFrame(()=>go("career-application"));
    } catch(err){setError(err.message||"नेटवर्क त्रुटि।");}
    finally{submitLock.current=false;setSubmitting(false);}
  };
  const copyReference=async()=>{
    try {await navigator.clipboard.writeText(receipt);setCopyMessage("आवेदन संख्या कॉपी हो गई।");}
    catch {setCopyMessage("आवेदन संख्या चुनकर कॉपी करें।");}
  };
  const track=async(e)=>{
    e.preventDefault();
    if(trackLock.current)return;
    setTrackError("");
    setResults(null);
    const applicationNumber=trackNumber.trim();
    const phone=normalizePhone(trackPhone);
    if(!(/^B19-[A-F0-9]{32}$/i.test(applicationNumber)||/^[a-fA-F0-9]{24}$/.test(applicationNumber))){
      return setTrackError("कृपया सही आवेदन संख्या दर्ज करें।");
    }
    if(!/^[6-9]\d{9}$/.test(phone)){
      return setTrackError("आवेदन के समय दर्ज किया गया सही मोबाइल नंबर डालें।");
    }
    trackLock.current=true;
    setTrackLoading(true);
    try{
      const result=await jsonRequest("/track",{applicationNumber,phone});
      setResults(Array.isArray(result.data)?result.data:[]);
    }catch(err){
      setTrackError(err.message||"आवेदन की स्थिति प्राप्त नहीं हो सकी।");
    }finally{
      trackLock.current=false;
      setTrackLoading(false);
    }
  };
  const logo=settings?.headerLogo && /\.(png|jpe?g|webp|gif|svg)$/i.test(settings.headerLogo)
    ? api+"/uploads/images/"+encodeURIComponent(settings.headerLogo) : "";
  const navItems=[["career-home","होम"],["career-positions","उपलब्ध पद"],["career-process","आवेदन प्रक्रिया"],["career-application","आवेदन फ़ॉर्म"],["career-track","स्थिति देखें"]];
  return (
    <main className="b19-career-v2" lang="hi" id="career-home">
      <header className="cv2-header">
        <div className="cv2-container cv2-header-inner">
          <a href="/" className="cv2-brand" aria-label="भारत 19 एक्सप्रेस होम">
            {logo?<img src={logo} alt={settings?.siteName||"भारत 19 एक्सप्रेस"}/>:<span>भारत <b>19</b> एक्सप्रेस</span>}
          </a>
          <button type="button" className="cv2-menu" aria-expanded={menu} aria-controls="career-navigation" aria-label="मेनू" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
          <nav id="career-navigation" className={menu?"cv2-nav open":"cv2-nav"} aria-label="करियर नेविगेशन">
            {navItems.map(([id,label])=><button type="button" key={id} className={activeNav===id?"cv2-active":""} onClick={()=>go(id)}>{label}</button>)}
          </nav>
          <a className="cv2-admin" href={adminUrl}><LockKeyhole size={17}/> व्यवस्थापक</a>
        </div>
      </header>
      <section className="cv2-hero" style={{"--career-hero-image":`url("${heroImage}")`}}>
        <div className="cv2-container cv2-hero-content">
          <span className="cv2-recruit"><Radio size={17}/> भर्ती जारी है</span>
          <h1>भारत 19 एक्सप्रेस की <span>टीम से जुड़ें</span></h1>
          <p>हमारे न्यूज़ चैनल और मासिक पत्रिका के लिए<br className="cv2-desktop"/> अपने क्षेत्र से पत्रकारिता की शुरुआत करें।</p>
          <div className="cv2-actions">
            <button onClick={()=>apply()} type="button" className="cv2-primary">ऑनलाइन आवेदन करें <ExternalLink size={19}/></button>
            <button onClick={()=>apply()} type="button" className="cv2-outline"><FilePenLine size={19}/> यहीं फ़ॉर्म भरें</button>
          </div>
        </div>
      </section>
      <section id="career-positions" className="cv2-section">
        <div className="cv2-container">
          <h2>उपलब्ध पद</h2>
          <div className="cv2-role-grid">{cards.map(([label,Icon,position])=><button type="button" className="cv2-role" key={label} onClick={()=>apply(position)}><Icon size={34} strokeWidth={1.8}/><strong>{label}</strong></button>)}</div>
        </div>
      </section>
      <section id="career-process" className="cv2-section cv2-process">
        <div className="cv2-container">
          <h2>आवेदन प्रक्रिया</h2>
          <div className="cv2-steps">{stages.map(([title,description],i)=><article key={title}><span className="cv2-step">{i+1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
          <button className="cv2-primary" type="button" onClick={()=>apply()}>ऑनलाइन आवेदन करें <ExternalLink size={18}/></button>
        </div>
      </section>
      <section id="career-application" className="cv2-section cv2-form-section">
        <div className="cv2-container">
          <h2>ऑनलाइन आवेदन फ़ॉर्म</h2>
          <p className="cv2-muted">आवेदन पूर्णतः निःशुल्क है। * अनिवार्य जानकारी</p>
          {receipt ? <div className="cv2-panel cv2-success" role="status">
            <CheckCircle2 size={44}/><h3>आपका आवेदन प्राप्त हो गया है।</h3>
            <p>अपनी आवेदन संख्या सुरक्षित रखें। आवेदन संख्या और पंजीकृत मोबाइल नंबर से स्थिति देख सकते हैं।</p>
            <div className="cv2-receipt">{receipt}</div>
            <div className="cv2-actions"><button className="cv2-secondary" type="button" onClick={copyReference}><Copy size={17}/> नंबर कॉपी करें</button><button className="cv2-primary" type="button" onClick={()=>go("career-track")}>स्थिति देखें <Search size={18}/></button></div>
            {copyMessage&&<p role="status">{copyMessage}</p>}
            <button className="cv2-text-button" type="button" onClick={()=>{setReceipt("");setCopyMessage("");}}>नया आवेदन करें</button>
          </div> :
          <form className="cv2-panel cv2-form" onSubmit={submit}>
            <fieldset disabled={submitting}>
              <div className="cv2-photo-row">
                <div className="cv2-photo-frame">{photoPreview?<img src={photoPreview} alt="चुनी हुई पासपोर्ट फोटो"/>:<><Camera size={28}/><span>पासपोर्ट फोटो</span></>}</div>
                <div className="cv2-photo-copy"><label htmlFor="career-photo">पासपोर्ट साइज फोटो *</label><p className="cv2-muted">अनुपात 35×45 mm · JPG, PNG, WebP · अधिकतम 2 MB</p>
                  <input id="career-photo" name="profileImage" type="file" accept="image/jpeg,image/png,image/webp" onChange={selectPhoto} required/>
                  {photoError&&<p className="cv2-error" role="alert">{photoError}</p>}
                </div>
              </div>
              <div className="cv2-fields">
                <label>पूरा नाम *<input name="name" autoComplete="name" value={form.name} onChange={update} required minLength={2} maxLength={100} placeholder="अपना पूरा नाम"/></label>
                <label>मोबाइल एवं WhatsApp नंबर *<input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={update} required maxLength={18} placeholder="10 अंकों का मोबाइल नंबर"/></label>
                <label>राज्य *<select name="state" value={form.state} onChange={update} required autoComplete="address-level1"><option value="">राज्य चुनें</option>{indianStates.map(s=><option key={s.code} value={s.name}>{s.name}</option>)}</select></label>
                <label>जनपद *<select name="district" value={form.district} onChange={update} disabled={!selectedState} required autoComplete="address-level2"><option value="">{selectedState?"जनपद चुनें":"पहले राज्य चुनें"}</option>{districts.map(d=><option key={d} value={d}>{d}</option>)}</select></label>
                <label>शहर, तहसील या ब्लॉक *<input name="area" value={form.area} onChange={update} required maxLength={100} placeholder="अपना कार्यक्षेत्र"/></label>
                <label>पद चुनें *<select name="position" value={form.position} onChange={update} required><option value="">पद चुनें</option>{positions.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
                <label>कार्य का माध्यम *<select name="medium" value={form.medium} onChange={update} required><option value="">माध्यम चुनें</option><option value="channel">चैनल</option><option value="magazine">पत्रिका</option><option value="both">दोनों</option></select></label>
                <label>पत्रकारिता का अनुभव *<select name="experience" value={form.experience} onChange={update} required><option value="">अनुभव चुनें</option><option value="fresher">नया अभ्यर्थी</option><option value="experienced">अनुभवी अभ्यर्थी</option></select></label>
                <div className="cv2-full"><span className="cv2-label">आपके कौशल *</span><div className="cv2-skills">{skills.map(([id,label])=><label className="cv2-check" key={id}><input type="checkbox" checked={form.skills.includes(id)} onChange={()=>toggleSkill(id)}/>{label}</label>)}</div></div>
                <label className="cv2-full">अपने क्षेत्र की एक प्रमुख खबर का सुझाव *<textarea name="newsIdea" value={form.newsIdea} onChange={update} required minLength={10} maxLength={2000} rows={4} placeholder="अपने क्षेत्र की किसी महत्वपूर्ण खबर का संक्षिप्त विवरण दें..."/></label>
                <label className="cv2-full">पिछले काम का लिंक (वैकल्पिक)<input name="workLink" type="url" value={form.workLink} onChange={update} maxLength={500} placeholder="https://..."/></label>
                <label className="cv2-full cv2-check cv2-consent"><input type="checkbox" name="consent" checked={form.consent} onChange={update} required/><span>मैं पुष्टि करता/करती हूँ कि दी गई जानकारी सही है और चयन प्रक्रिया हेतु भारत 19 एक्सप्रेस को मेरे आवेदन व फोटो का उपयोग करने की सहमति देता/देती हूँ।</span></label>
              </div>
              {error&&<p className="cv2-error" role="alert">{error}</p>}
              <button className="cv2-primary cv2-submit" disabled={submitting} type="submit">{submitting?"आवेदन जमा हो रहा है…":"आवेदन जमा करें"} <CheckCircle2 size={18}/></button>
            </fieldset>
          </form>}
        </div>
      </section>
      <section id="career-track" className="cv2-section cv2-track-section">
        <div className="cv2-container">
          <h2>आवेदन की स्थिति देखें</h2>
          <p className="cv2-muted">अपनी आवेदन संख्या और पंजीकृत मोबाइल नंबर दर्ज करें।</p>
          <div className="cv2-panel">
            <form className="cv2-form" onSubmit={track}>
              <fieldset disabled={trackLoading}>
                <div className="cv2-fields">
                  <label>आवेदन संख्या *
                    <input value={trackNumber} onChange={e=>{setTrackNumber(e.target.value);setResults(null);setTrackError("");}} required maxLength={40} placeholder="अपनी आवेदन संख्या दर्ज करें" autoComplete="off"/>
                  </label>
                  <label>पंजीकृत मोबाइल नंबर *
                    <input type="tel" inputMode="tel" value={trackPhone} onChange={e=>{setTrackPhone(e.target.value);setResults(null);setTrackError("");}} maxLength={18} required placeholder="10 अंकों का मोबाइल नंबर"/>
                  </label>
                </div>
                <div className="cv2-actions">
                  <button type="submit" className="cv2-primary" disabled={trackLoading}>
                    {trackLoading?"कृपया प्रतीक्षा करें…":"स्थिति खोजें"} <Search size={17}/>
                  </button>
                </div>
              </fieldset>
              {trackError&&<p className="cv2-error" role="alert">{trackError}</p>}
            </form>
            {results!==null&&<div className="cv2-results" aria-live="polite">{results.length?results.map(item=><article key={item.applicationNumber} className="cv2-result">
              <div className="cv2-result-top"><strong>{positionLabels[item.position]||item.position}</strong><span className={"cv2-status "+(statusLabels[item.status]?item.status:"unknown")}>{statusLabels[item.status]||item.status}</span></div>
              <p className="cv2-reference">आवेदन संख्या: {item.applicationNumber}</p><p className="cv2-muted">आवेदन: {dateText(item.appliedAt)} · अंतिम अपडेट: {dateText(item.updatedAt)}</p>
              <p>{statusMessages[item.status]||""}</p>
            </article>):<p>कोई आवेदन नहीं मिला।</p>}</div>}
          </div>
        </div>
      </section>
      <footer className="cv2-footer"><div className="cv2-container"><a href="/">भारत 19 एक्सप्रेस</a><span>© {new Date().getFullYear()} सर्वाधिकार सुरक्षित</span></div></footer>
    </main>
  );
}
