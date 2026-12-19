import React, { useRef, useState } from "react";
import { getAllStates, getDistricts } from "india-state-district";
import "./Career.css";

const API = "https://api.bharat19express.com";
const indianStates = [...getAllStates()].sort(
    (a, b) => a.name.localeCompare(b.name)
);

const positions = [
    ["state-bureau-chief", "स्टेट ब्यूरो चीफ", "प्रदेश स्तर"],
    ["division-incharge", "मंडल प्रभारी", "मंडल स्तर"],
    ["district-bureau-chief", "जिला ब्यूरो चीफ", "जनपद स्तर"],
    ["district-reporter", "जिला संवाददाता", "जनपद स्तर"],
    ["tehsil-reporter", "तहसील संवाददाता", "तहसील स्तर"],
    ["block-reporter", "ब्लॉक संवाददाता", "विकासखंड स्तर"],
    ["rural-reporter", "ग्रामीण संवाददाता", "ग्राम पंचायत स्तर"],
    ["video-reporter", "वीडियो रिपोर्टर", "वीडियो एवं ग्राउंड रिपोर्टिंग"],
    ["freelance-writer", "स्वतंत्र लेखक", "पत्रिका एवं विशेष लेख"],
    ["photojournalist", "फोटो जर्नलिस्ट", "फोटोग्राफी एवं वीडियोग्राफी"],
];

const stages = [
    ["ऑनलाइन आवेदन", "पूर्णतः निःशुल्क आवेदन करें।"],
    ["आवेदन की समीक्षा", "जिले एवं कार्यक्षेत्र के अनुसार समीक्षा।"],
    ["टेलीफोनिक इंटरव्यू", "लगभग 10 मिनट का इंटरव्यू।"],
    ["रिपोर्टिंग का नमूना", "एक मिनट की वीडियो रिपोर्ट या 150–200 शब्दों की खबर।"],
    ["चयन एवं प्रशिक्षण", "दस्तावेज सत्यापन और ऑनलाइन प्रशिक्षण।"],
    ["नियुक्ति एवं कार्य आवंटन", "लिखित अनुबंध और अधिकृत नियुक्ति पत्र।"],
    ["कार्य की समीक्षा", "एक महीने के कार्य की समीक्षा।"],
];

const skills = [
    ["reporting", "रिपोर्टिंग"],
    ["writing", "लेखन"],
    ["interview", "इंटरव्यू"],
    ["photography", "फोटोग्राफी"],
    ["videography", "वीडियोग्राफी"],
];

const blankForm = {
    name: "",
    phone: "",
    state: "",
    district: "",
    area: "",
    position: "",
    medium: "",
    experience: "",
    skills: [],
    newsIdea: "",
    workLink: "",
    consent: false,
};

export default function Career({ apiBase = API }) {
    const [form, setForm] = useState(blankForm);
    const selectedState = indianStates.find(
        (state) => state.name === form.state
    );

    const districts = selectedState
        ? [...new Set(getDistricts(selectedState.code))].sort(
            (a, b) => a.localeCompare(b)
        )
        : [];


    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [receipt, setReceipt] = useState("");
    const formSection = useRef(null);
    const submitLock = useRef(false);

    const update = (event) => {
        const { name, type, checked, value } = event.target;

        setForm((old) => ({
            ...old,

            [name]: type === "checkbox" ? checked : value,

            ...(name === "state" && {
                district: "",
            }),
        }));
    };

    const toggleSkill = (value) => {
        setForm((old) => ({
            ...old,
            skills: old.skills.includes(value)
                ? old.skills.filter((skill) => skill !== value)
                : [...old.skills, value],
        }));
    };

    const goToForm = (position) => {
        if (position) {
            setForm((old) => ({ ...old, position }));
            setReceipt("");
        }
        formSection.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        const field = formSection.current?.querySelector("input[name='name']");
        field?.focus({ preventScroll: true });
    };

    const submit = async (event) => {
        event.preventDefault();
        if (submitLock.current) return;
        setError("");
        setReceipt("");

        const phone = form.phone.trim().replace(/[\s()-]/g, "").replace(/^\+91/, "");
        if (!/^[6-9]\d{9}$/.test(phone)) {
            setError("कृपया सही 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।");
            return;
        }
        if (form.skills.length === 0) {
            setError("कृपया कम से कम एक कौशल चुनें।");
            return;
        }
        if (!form.consent) {
            setError("कृपया घोषणा एवं सहमति स्वीकार करें।");
            return;
        }

        submitLock.current = true;
        setSubmitting(true);

        if (!selectedState) {
            setError("कृपया सही राज्य का चयन करें।");
            return;
        }

        if (!form.district || !districts.includes(form.district)) {
            setError("कृपया चयनित राज्य का सही जनपद चुनें।");
            return;
        }



        try {
            const response = await fetch(
                `${apiBase.replace(/\/+$/, "")}/api/careers/applications`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ ...form, phone }),
                }
            );
            const result = await response.json().catch(() => null);
            if (!response.ok || !result?.success || !result.applicationId) {
                throw new Error(result?.message || "आवेदन जमा नहीं हो सका। कृपया पुनः प्रयास करें।");
            }
            setReceipt(result.applicationId);
            setForm({ ...blankForm, skills: [] });
        } catch (err) {
            setError(err.message || "नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।");
        } finally {
            submitLock.current = false;
            setSubmitting(false);
        }
    };

    return (
        <main className="b19-career" lang="hi">
            <div className="b19-career-inner">
                <header className="b19-career-hero">
                    <div className="b19-career-hero-copy">
                        <p className="b19-career-eyebrow">भारत 19 एक्सप्रेस · संवाददाता चयन अभियान</p>
                        <h1>बनें अपने क्षेत्र की आवाज़</h1>
                        <p className="b19-career-intro">
                            अपने क्षेत्र की समस्याओं, विकास कार्यों, जनहित और सकारात्मक खबरों को
                            प्रमुखता से उठाएं। हमारे न्यूज़ पोर्टल, YouTube चैनल, मासिक पत्रिका
                            एवं दैनिक ई-पेपर से संवाददाता के रूप में जुड़ें।
                        </p>
                        <div className="b19-career-hero-actions">
                            <button type="button" className="b19-career-cta" onClick={() => goToForm()}>
                                ऑनलाइन आवेदन करें <span aria-hidden="true">→</span>
                            </button>
                            <span className="b19-career-free">✓ आवेदन पूर्णतः निःशुल्क है</span>
                        </div>
                    </div>
                    <div className="b19-career-hero-note">
                        <span>आपके क्षेत्र की खबर,</span>
                        <strong>आपकी आवाज़,<br />हमारी पहचान।</strong>
                        <p>अनुभवी एवं नए इच्छुक अभ्यर्थी आवेदन कर सकते हैं।</p>
                    </div>
                </header>

                <section className="b19-career-positions" aria-labelledby="positions-heading">
                    <div className="b19-career-section-head">
                        <h2 id="positions-heading">उपलब्ध पद एवं कार्यक्षेत्र</h2>
                        <p>अपनी रुचि और कार्यक्षेत्र के अनुसार पद चुनें।</p>
                    </div>
                    <div className="b19-career-position-grid">
                        {positions.map(([id, name, area]) => (
                            <article className="b19-career-role" key={id}>
                                <div><h3>{name}</h3><p>{area}</p></div>
                                <button
                                    type="button"
                                    className="b19-career-role-button"
                                    aria-label={`${name} पद के लिए आवेदन करें`}
                                    onClick={() => goToForm(id)}
                                >
                                    आवेदन <span aria-hidden="true">→</span>
                                </button>
                            </article>
                        ))}
                    </div>
                </section>

                <div className="b19-career-main-grid">
                    <section className="b19-career-process" aria-labelledby="process-heading">
                        <h2 id="process-heading">चयन प्रक्रिया</h2>
                        <ol>
                            {stages.map(([title, detail], index) => (
                                <li key={title}>
                                    <span className="b19-career-step" aria-hidden="true">{index + 1}</span>
                                    <div><h3>{title}</h3><p>{detail}</p></div>
                                </li>
                            ))}
                        </ol>
                    </section>

                    <section className="b19-career-application" ref={formSection} aria-labelledby="application-heading">
                        <div className="b19-career-section-head">
                            <h2 id="application-heading">ऑनलाइन आवेदन फॉर्म</h2>
                            <p>कृपया सही जानकारी भरें। * अनिवार्य जानकारी</p>
                        </div>
                        {receipt ? (
                            <div className="b19-career-success" role="status" tabIndex={0}>
                                <h3>आपका आवेदन प्राप्त हो गया है।</h3>
                                <p>आवेदन संदर्भ संख्या: <strong>{receipt}</strong></p>
                                <p>चयन प्रक्रिया के अनुसार आपके आवेदन की समीक्षा की जाएगी।</p>
                                <button type="button" className="b19-career-role-button" onClick={() => setReceipt("")}>
                                    नया आवेदन करें
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={submit} className="b19-career-form">
                                <fieldset disabled={submitting}>
                                    <div className="b19-career-fields">
                                        <label>पूरा नाम *
                                            <input name="name" autoComplete="name" value={form.name} onChange={update} required minLength={2} maxLength={100} placeholder="अपना पूरा नाम दर्ज करें" />
                                        </label>
                                        <label>मोबाइल एवं WhatsApp नंबर *
                                            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={update} required maxLength={18} placeholder="10 अंकों का मोबाइल नंबर" />
                                        </label>
                                        <label>
                                            राज्य *

                                            <select
                                                name="state"
                                                autoComplete="address-level1"
                                                value={form.state}
                                                onChange={update}
                                                required
                                            >
                                                <option value="">राज्य का चयन करें</option>

                                                {indianStates.map((state) => (
                                                    <option
                                                        key={state.code}
                                                        value={state.name}
                                                    >
                                                        {state.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </label>

                                        <label>
                                            जनपद *

                                            <select
                                                name="district"
                                                autoComplete="address-level2"
                                                value={form.district}
                                                onChange={update}
                                                disabled={!form.state}
                                                required
                                            >
                                                <option value="">
                                                    {!form.state
                                                        ? "पहले राज्य का चयन करें"
                                                        : "जनपद का चयन करें"}
                                                </option>

                                                {districts.map((district) => (
                                                    <option
                                                        key={district}
                                                        value={district}
                                                    >
                                                        {district}
                                                    </option>
                                                ))}
                                            </select>
                                        </label>
                                        <label>शहर, तहसील या ब्लॉक *
                                            <input name="area" value={form.area} onChange={update} required maxLength={100} placeholder="अपना कार्यक्षेत्र दर्ज करें" />
                                        </label>
                                        <label>पद चुनें *
                                            <select name="position" required value={form.position} onChange={update}>
                                                <option value="">पद का चयन करें</option>
                                                {positions.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
                                            </select>
                                        </label>
                                        <label>कार्य का माध्यम *
                                            <select name="medium" value={form.medium} onChange={update} required>
                                                <option value="">माध्यम चुनें</option>
                                                <option value="channel">चैनल</option>
                                                <option value="magazine">पत्रिका</option>
                                                <option value="both">दोनों</option>
                                            </select>
                                        </label>
                                        <label>पत्रकारिता का अनुभव *
                                            <select name="experience" value={form.experience} onChange={update} required>
                                                <option value="">अनुभव चुनें</option>
                                                <option value="fresher">नया अभ्यर्थी</option>
                                                <option value="experienced">अनुभवी अभ्यर्थी</option>
                                            </select>
                                        </label>
                                        <div className="b19-career-full b19-career-skillset" role="group" aria-labelledby="skills-heading">
                                            <span id="skills-heading" className="b19-career-field-label">आपके कौशल *</span>
                                            <div className="b19-career-skills">
                                                {skills.map(([id, name]) => (
                                                    <label key={id} className="b19-career-check">
                                                        <input type="checkbox" checked={form.skills.includes(id)} onChange={() => toggleSkill(id)} />
                                                        {name}
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                        <label className="b19-career-full">अपने क्षेत्र की एक प्रमुख खबर का सुझाव *
                                            <textarea name="newsIdea" value={form.newsIdea} onChange={update} required minLength={10} maxLength={2000} rows={4} placeholder="अपने क्षेत्र की किसी महत्वपूर्ण खबर का संक्षिप्त विवरण दें..." />
                                        </label>
                                        <label className="b19-career-full">पूर्व में किए गए कार्य का लिंक (वैकल्पिक)
                                            <input name="workLink" type="url" value={form.workLink} onChange={update} maxLength={500} placeholder="https://..." />
                                        </label>
                                    </div>
                                    <label className="b19-career-consent">
                                        <input name="consent" type="checkbox" checked={form.consent} onChange={update} required />
                                        <span>मैं पुष्टि करता/करती हूँ कि दी गई जानकारी सही है। मैं आवेदन की समीक्षा एवं चयन प्रक्रिया के लिए भारत 19 एक्सप्रेस को इस जानकारी के उपयोग और मुझसे संपर्क करने की सहमति देता/देती हूँ।</span>
                                    </label>
                                    {error && <p className="b19-career-error" role="alert">{error}</p>}
                                    <button type="submit" className="b19-career-submit" disabled={submitting}>
                                        {submitting ? "आवेदन जमा हो रहा है..." : "आवेदन जमा करें →"}
                                    </button>
                                </fieldset>
                            </form>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
}
