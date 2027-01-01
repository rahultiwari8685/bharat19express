import React, { useEffect, useRef, useState } from "react";
import { getAllStates, getDistricts } from "india-state-district";
import {
  Mic,
  Building2,
  NotebookPen,
  Radio,
  Tv,
  Video,
  LockKeyhole,
  ExternalLink,
  Search,
  Camera,
  CheckCircle2,
  Copy,
} from "lucide-react";
import heroImage from "./assets/career-hero.png";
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
  ["reporting", "रिपोर्टिंग"], ["writing", "लेखन"], ["interview", "इंटरव्यू"],
  ["photography", "फोटोग्राफी"], ["videography", "वीडियोग्राफी"],
];
const statusLabels = {
  pending: "आवेदन प्राप्त", reviewing: "समीक्षा जारी", shortlisted: "शॉर्टलिस्टेड",
  selected: "चयनित", rejected: "चयन नहीं हुआ",
};
const statusMessages = {
  pending: "आपका आवेदन प्राप्त हो गया है। समीक्षा की प्रतीक्षा करें।",
  reviewing: "आपकी जानकारी की समीक्षा की जा रही है।",
  shortlisted: "आप अगले चरण के लिए शॉर्टलिस्ट किए गए हैं। टीम के संपर्क की प्रतीक्षा करें।",
  selected: "आपका आवेदन चयनित है। आगे की जानकारी के लिए टीम के संपर्क की प्रतीक्षा करें।",
  rejected: "इस चयन प्रक्रिया में आपका आवेदन चयनित नहीं हुआ।",
};

const blank = {
  name: "",
  phone: "",
  email: "",
  state: "",
  district: "",
  area: "",
  position: "",
  medium: "",
  highestQualification: "",
  experience: "",
  skills: [],
  newsIdea: "",
  workLink: "",
  consent: false,
};

const indianStates = [...getAllStates()].sort((a, b) => a.name.localeCompare(b.name));

const normalizePhone = value => value.trim().replace(/[\s()-]/g, "").replace(/^\+91/, "");

const dateText = value => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString("hi-IN", {
    timeZone: "Asia/Kolkata", day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: true
  });
};

export default function Career({ apiBase = API, adminUrl = "https://admin.bharat19express.com" }) {
  const api = apiBase.replace(/\/+$/, "");
  const endpoint = api + "/api/careers";


  const [activeForm, setActiveForm] = useState("application");

  const [form, setForm] = useState(blank);
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState("");
  const [error, setError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const submitLock = useRef(false);
  const [trackNumber, setTrackNumber] = useState("");
  const [trackPhone, setTrackPhone] = useState("");
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackError, setTrackError] = useState("");
  const [results, setResults] = useState(null);
  const trackLock = useRef(false);
  const selectedState = indianStates.find(s => s.name === form.state);
  const districts = selectedState ? [...new Set(getDistricts(selectedState.code))].sort((a, b) => a.localeCompare(b)) : [];


  useEffect(() => {
    if (!photo) { setPhotoPreview(""); return; }
    const url = URL.createObjectURL(photo);
    setPhotoPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const showForm = (formType) => {
    if (submitLock.current) return;

    setActiveForm(formType);

    go("career-form-area");
  };

  const apply = (position) => {
    if (submitLock.current) return;

    if (position) {
      setForm((old) => ({
        ...old,
        position,
      }));
    }

    setReceipt("");
    setCopyMessage("");

    showForm("application");
  };


  const update = e => {
    const { name, value, type, checked } = e.target;
    setForm(old => ({ ...old, [name]: type === "checkbox" ? checked : value, ...(name === "state" ? { district: "" } : {}) }));
  };

  const toggleSkill = value => setForm(old => ({ ...old, skills: old.skills.includes(value) ? old.skills.filter(s => s !== value) : [...old.skills, value] }));
  const selectPhoto = e => {
    setPhotoError("");
    setPhoto(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 2 * 1024 * 1024) {
      setPhoto(null); e.target.value = ""; setPhotoError("JPG, PNG या WebP फोटो चुनें (अधिकतम 2 MB)।"); return;
    }
    setPhoto(file);
  };

  const jsonRequest = async (path, body) => {
    const response = await fetch(endpoint + path, { method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", body: JSON.stringify(body) });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result?.success) throw new Error(result?.message || "अनुरोध पूरा नहीं हो सका।");
    return result;
  };

  const submit = async e => {
    e.preventDefault(); if (submitLock.current) return;
    setError(""); setCopyMessage("");
    const phone = normalizePhone(form.phone);
    const email = form.email.trim().toLowerCase();

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return setError("कृपया सही ईमेल आईडी दर्ज करें।");
    }
    if (form.name.trim().length < 2) return setError("कृपया अपना पूरा नाम दर्ज करें।");
    if (!/^[6-9]\d{9}$/.test(phone)) return setError("सही 10 अंकों का मोबाइल नंबर दर्ज करें।");
    if (!selectedState || !districts.includes(form.district)) return setError("सही राज्य और जिला चुनें।");
    if (!photo) return setError("पासपोर्ट साइज फोटो लगाएं।");


    if (
      ![
        "10th",
        "12th",
        "diploma",
        "graduate",
        "postgraduate",
        "phd",
        "other",
      ].includes(form.highestQualification)
    ) {
      return setError("कृपया अपनी उच्चतम योग्यता चुनें।");
    }

    if (!form.skills.length) return setError("कम से कम एक कौशल चुनें।");
    if (form.newsIdea.trim().length < 10) return setError("कृपया खबर का पूरा सुझाव दर्ज करें।");
    if (!form.consent) return setError("घोषणा एवं सहमति स्वीकार करें।");
    submitLock.current = true; setSubmitting(true);

    try {
      const data = new FormData();
      data.append(
        "application",
        JSON.stringify({
          ...form,
          phone,
          email,
        })
      );
      data.append("profileImage", photo);

      const response = await fetch(endpoint + "/applications", {
        method: "POST",
        body: data
      });

      const result = await response.json().catch(() => null);

      if (response.status === 409) {
        setError(
          result?.message ||
          "इस मोबाइल नंबर या ईमेल आईडी से पहले ही आवेदन किया जा चुका है।"
        );

        return;
      }

      if (!response.ok || !result?.success || !(result.applicationNumber || result.applicationId))
        throw new Error(result?.message || "आवेदन जमा नहीं हो सका।");

      setReceipt(result.applicationNumber || result.applicationId);

      setTrackNumber(result.applicationNumber || result.applicationId);
      setTrackPhone(phone); setResults(null); setTrackError("");
      setForm({ ...blank, skills: [] }); setPhoto(null); setPhotoError("");
      requestAnimationFrame(() => go("career-application"));
    }
    catch (err) {
      setError(err.message || "नेटवर्क त्रुटि।");
    }
    finally {
      submitLock.current = false; setSubmitting(false);
    }
  };

  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(receipt); setCopyMessage("आवेदन संख्या कॉपी हो गई।");
    }
    catch {
      setCopyMessage("आवेदन संख्या चुनकर कॉपी करें।");
    }
  };

  const track = async (e) => {
    e.preventDefault();
    if (trackLock.current) return;
    setTrackError("");
    setResults(null);
    const applicationNumber = trackNumber.trim();
    const phone = normalizePhone(trackPhone);
    if (
      !(
        /^B19-\d{6}$/i.test(applicationNumber) ||
        /^B19-\d{4}-\d{6}$/i.test(applicationNumber) ||
        /^B19-[A-F0-9]{16}$/i.test(applicationNumber) ||
        /^B19-[A-F0-9]{32}$/i.test(applicationNumber) ||
        /^[a-fA-F0-9]{24}$/.test(applicationNumber)
      )
    ) {
      return setTrackError(
        "कृपया सही आवेदन संख्या दर्ज करें।"
      );
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return setTrackError("आवेदन के समय दर्ज किया गया सही मोबाइल नंबर डालें।");
    }
    trackLock.current = true;
    setTrackLoading(true);
    try {
      const result = await jsonRequest("/track", { applicationNumber, phone });
      setResults(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setTrackError(err.message || "आवेदन की स्थिति प्राप्त नहीं हो सकी।");
    } finally {
      trackLock.current = false;
      setTrackLoading(false);
    }
  };

  return (
    <main className="b19-career-v2" lang="hi" id="career-home">

      <section
        className="cv2-hero"
        style={{
          "--career-hero-image": `url("${heroImage}")`,
        }}
      >

        <div className="cv2-container cv2-hero-content">

          <span className="cv2-recruit">
            <Radio size={17} />
            हमारी टीम से जुड़ें
          </span>

          <h1>
            भारत 19 एक्सप्रेस की
            <span>टीम से जुड़ें</span>
          </h1>

          <p>
            हमारे न्यूज़ चैनल और मासिक पत्रिका के लिए

            <br className="cv2-desktop" />

            अपने क्षेत्र से पत्रकारिता की शुरुआत करें।
          </p>

          <div className="cv2-actions">

            <button
              onClick={() => apply()}
              type="button"
              className="cv2-primary"
            >
              ऑनलाइन आवेदन करें
              <ExternalLink size={19} />
            </button>

            <button
              onClick={() => showForm("status")}
              type="button"
              className="cv2-outline"
            >
              <Search size={19} />
              आवेदन की स्थिति देखें
            </button>

          </div>

        </div>

      </section>

      <section id="career-positions" className="cv2-section">
        <div className="cv2-container">
          <h2>उपलब्ध पद</h2>
          <div className="cv2-role-grid">{cards.map(([label, Icon, position]) => <button type="button" className="cv2-role" key={label} onClick={() => apply(position)}><Icon size={34} strokeWidth={1.8} /><strong>{label}</strong></button>)}</div>
        </div>
      </section>

      <section id="career-process" className="cv2-section cv2-process">
        <div className="cv2-container">
          <h2>आवेदन प्रक्रिया</h2>
          <div className="cv2-steps">{stages.map(([title, description], i) => <article key={title}><span className="cv2-step">{i + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
          <div className="cv2-actions">

            <button
              className="cv2-primary"
              type="button"
              onClick={() => apply()}
            >
              ऑनलाइन आवेदन करें
              <ExternalLink size={18} />
            </button>


          </div>
        </div>
      </section>

      <div id="career-form-area">
        <section
          id="career-application"
          className="cv2-section cv2-form-section"
          hidden={activeForm !== "application"}
        >
          <div className="cv2-container">
            <h2>ऑनलाइन आवेदन फ़ॉर्म</h2>
            <p className="cv2-muted">आवेदन पूर्णतः निःशुल्क है। * अनिवार्य जानकारी</p>
            {receipt ? <div className="cv2-panel cv2-success" role="status">
              <CheckCircle2 size={44} /><h3>आपका आवेदन प्राप्त हो गया है।</h3>
              <p>अपनी आवेदन संख्या सुरक्षित रखें। आवेदन संख्या और पंजीकृत मोबाइल नंबर से स्थिति देख सकते हैं।</p>
              <div className="cv2-receipt">{receipt}</div>
              <div className="cv2-actions"><button className="cv2-secondary" type="button" onClick={copyReference}><Copy size={17} /> नंबर कॉपी करें</button><button className="cv2-primary" type="button"
                onClick={() => showForm("status")}
              >स्थिति देखें <Search size={18} /></button></div>
              {copyMessage && <p role="status">{copyMessage}</p>}
              <button className="cv2-text-button" type="button" onClick={() => { setReceipt(""); setCopyMessage(""); }}>नया आवेदन करें</button>
            </div> :
              <form className="cv2-panel cv2-form" onSubmit={submit}>
                <fieldset disabled={submitting}>
                  <div className="cv2-photo-row">
                    <div className="cv2-photo-frame">{photoPreview ? <img src={photoPreview} alt="चुनी हुई पासपोर्ट फोटो" /> : <><Camera size={28} /><span>पासपोर्ट फोटो</span></>}</div>
                    <div className="cv2-photo-copy"><label htmlFor="career-photo">पासपोर्ट साइज फोटो *</label><p className="cv2-muted">अनुपात 35×45 mm · JPG, PNG, WebP · अधिकतम 2 MB</p>
                      <input id="career-photo" name="profileImage" type="file" accept="image/jpeg,image/png,image/webp" onChange={selectPhoto} required />
                      {photoError && <p className="cv2-error" role="alert">{photoError}</p>}
                    </div>
                  </div>
                  <div className="cv2-fields">
                    <label>पूरा नाम *<input name="name" autoComplete="name" value={form.name} onChange={update} required minLength={2} maxLength={100} placeholder="अपना पूरा नाम" /></label>
                    <label>मोबाइल एवं WhatsApp नंबर *<input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={update} required maxLength={18} placeholder="10 अंकों का मोबाइल नंबर" /></label>
                    <label>
                      ईमेल आईडी *
                      <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={update}
                        required
                        maxLength={254}
                        placeholder="अपनी ईमेल आईडी दर्ज करें"
                      />
                    </label>

                    <label>राज्य *<select name="state" value={form.state} onChange={update} required autoComplete="address-level1">
                      <option value="">राज्य चुनें</option>
                      {indianStates.map(s => <option key={s.code} value={s.name}>{s.name}</option>)}
                    </select>
                    </label>

                    <label>जनपद *<select name="district" value={form.district} onChange={update} disabled={!selectedState} required autoComplete="address-level2"><option value="">{selectedState ? "जनपद चुनें" : "पहले राज्य चुनें"}</option>{districts.map(d => <option key={d} value={d}>{d}</option>)}</select></label>
                    <label>शहर, तहसील या ब्लॉक *<input name="area" value={form.area} onChange={update} required maxLength={100} placeholder="अपना कार्यक्षेत्र" /></label>
                    <label>पद चुनें *<select name="position" value={form.position} onChange={update} required><option value="">पद चुनें</option>{positions.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
                    <label>कार्य का माध्यम *<select name="medium" value={form.medium} onChange={update} required><option value="">माध्यम चुनें</option><option value="channel">चैनल</option><option value="magazine">पत्रिका</option><option value="both">दोनों</option></select></label>
                    <label>
                      उच्चतम योग्यता *
                      <select
                        name="highestQualification"
                        value={form.highestQualification}
                        onChange={update}
                        required
                      >
                        <option value="">अपनी उच्चतम योग्यता चुनें</option>
                        <option value="10th">10वीं (हाईस्कूल)</option>
                        <option value="12th">12वीं (इंटरमीडिएट)</option>
                        <option value="diploma">आईटीआई / डिप्लोमा</option>
                        <option value="graduate">स्नातक (Graduation)</option>
                        <option value="postgraduate">
                          स्नातकोत्तर (Post Graduation)
                        </option>
                        <option value="phd">पीएचडी (Ph.D.)</option>
                        <option value="other">अन्य</option>
                      </select>
                    </label>
                    <label>पत्रकारिता का अनुभव *<select name="experience" value={form.experience} onChange={update} required><option value="">अनुभव चुनें</option><option value="fresher">नया अभ्यर्थी</option><option value="experienced">अनुभवी अभ्यर्थी</option></select></label>
                    <div className="cv2-full"><span className="cv2-label">आपके कौशल *</span><div className="cv2-skills">{skills.map(([id, label]) => <label className="cv2-check" key={id}><input type="checkbox" checked={form.skills.includes(id)} onChange={() => toggleSkill(id)} />{label}</label>)}</div></div>
                    <label className="cv2-full">अपने क्षेत्र की एक प्रमुख खबर का सुझाव *<textarea name="newsIdea" value={form.newsIdea} onChange={update} required minLength={10} maxLength={2000} rows={4} placeholder="अपने क्षेत्र की किसी महत्वपूर्ण खबर का संक्षिप्त विवरण दें..." /></label>
                    <label className="cv2-full">पिछले काम का लिंक (वैकल्पिक)<input name="workLink" type="url" value={form.workLink} onChange={update} maxLength={500} placeholder="https://..." /></label>
                    <label className="cv2-full cv2-check cv2-consent"><input type="checkbox" name="consent" checked={form.consent} onChange={update} required /><span>मैं पुष्टि करता/करती हूँ कि दी गई जानकारी सही है और चयन प्रक्रिया हेतु भारत 19 एक्सप्रेस को मेरे आवेदन व फोटो का उपयोग करने की सहमति देता/देती हूँ।</span></label>
                  </div>
                  {error && <p className="cv2-error" role="alert">{error}</p>}
                  <button className="cv2-primary cv2-submit" disabled={submitting} type="submit">{submitting ? "आवेदन जमा हो रहा है…" : "आवेदन जमा करें"} <CheckCircle2 size={18} /></button>
                </fieldset>
              </form>}
          </div>
        </section>

        <section
          id="career-track"
          className="cv2-section cv2-track-section"
          hidden={activeForm !== "status"}
        >
          <div className="cv2-container">
            <h2>आवेदन की स्थिति देखें</h2>
            <p className="cv2-muted">अपनी आवेदन संख्या और पंजीकृत मोबाइल नंबर दर्ज करें।</p>
            <div className="cv2-panel">
              <form className="cv2-form" onSubmit={track}>
                <fieldset disabled={trackLoading}>
                  <div className="cv2-fields">
                    <label>आवेदन संख्या *
                      <input value={trackNumber} onChange={e => { setTrackNumber(e.target.value); setResults(null); setTrackError(""); }} required maxLength={40} placeholder="अपनी आवेदन संख्या दर्ज करें" autoComplete="off" />
                    </label>
                    <label>पंजीकृत मोबाइल नंबर *
                      <input type="tel" inputMode="tel" value={trackPhone} onChange={e => { setTrackPhone(e.target.value); setResults(null); setTrackError(""); }} maxLength={18} required placeholder="10 अंकों का मोबाइल नंबर" />
                    </label>
                  </div>
                  <div className="cv2-actions">
                    <button
                      type="submit"
                      className="cv2-primary"
                      disabled={trackLoading}
                    >
                      {trackLoading
                        ? "कृपया प्रतीक्षा करें…"
                        : "स्थिति खोजें"}

                      <Search size={17} />
                    </button>

                    <button
                      type="button"
                      className="cv2-secondary"
                      onClick={() => apply()}
                    >
                      नया आवेदन करें
                      <ExternalLink size={17} />
                    </button>
                  </div>
                </fieldset>
                {trackError && <p className="cv2-error" role="alert">{trackError}</p>}
              </form>
              {results !== null && <div className="cv2-results" aria-live="polite">{results.length ? results.map(item => <article key={item.applicationNumber} className="cv2-result">
                <div className="cv2-result-top"><strong>{positionLabels[item.position] || item.position}</strong><span className={"cv2-status " + (statusLabels[item.status] ? item.status : "unknown")}>{statusLabels[item.status] || item.status}</span></div>
                <p className="cv2-reference">आवेदन संख्या: {item.applicationNumber}</p><p className="cv2-muted">आवेदन: {dateText(item.appliedAt)} · अंतिम अपडेट: {dateText(item.updatedAt)}</p>
                <p>
                  {statusMessages[item.status] || ""}
                </p>

                {/* Admin message for applicant */}

                {typeof item.statusNote === "string" &&
                  item.statusNote.trim() && (

                    <div className="cv2-status-note">

                      <h4>
                        भारत 19 एक्सप्रेस का संदेश
                      </h4>

                      <p>
                        {item.statusNote}
                      </p>

                    </div>

                  )}
              </article>) : <p>कोई आवेदन नहीं मिला।</p>}</div>}
            </div>
          </div>
        </section>

      </div>

    </main>
  );
}
