// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { useTranslation } from "react-i18next";

// import FooterCopyright from "../FooterCopyright";

// const API = "https://api.bharat19express.com";

// const FooterAreaTwo = () => {
//   const { t } = useTranslation();

//   const [settings, setSettings] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchSiteSettings();
//   }, []);

//   const fetchSiteSettings = async () => {
//     try {
//       const res = await fetch(`${API}/api/site-settings`);
//       const data = await res.json();

//       if (data.success && data.data) {
//         setSettings(data.data);
//       }
//     } catch (error) {
//       console.error("Site Settings API Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const footerLogo = settings?.footerLogo
//     ? `${API}/uploads/images/${settings.footerLogo}`
//     : "";

//   const phoneNumbers = settings?.phone
//     ? settings.phone
//       .split(",")
//       .map((phone) => phone.trim())
//       .filter(Boolean)
//     : [];

//   const emails = settings?.email
//     ? settings.email
//       .split(",")
//       .map((email) => email.trim())
//       .filter(Boolean)
//     : [];

//   return (
//     <div
//       className="footer footer_area3 white_bg"
//       style={{
//         paddingTop: "20px",
//         paddingBottom: "0px",
//         marginTop: 0,
//         marginBottom: 0,
//       }}
//     >
//       <div className="container">
//         <div className="row">
//           <div className="col-md-6 col-lg-4">
//             <div
//               className="single_footer3"
//               style={{ margin: 0, padding: 0 }}
//             >
            
//               <div
//                 className="logo"
//                 style={{
//                   margin: 0,
//                   padding: 0,
//                   lineHeight: 0,
//                 }}
//               >
//                 <Link
//                   to="/"
//                   style={{
//                     display: "inline-block",
//                     margin: 0,
//                     padding: 0,
//                   }}
//                 >
//                   {footerLogo ? (
//                     <img
//                       src={footerLogo}
//                       alt={settings?.siteName || "Bharat 19 Express"}
//                       style={{
//                         display: "block",
//                         width: "250px",
//                         maxWidth: "100%",
//                         height: "auto",
//                         margin: 0,
//                         padding: 0,
//                       }}
//                     />
//                   ) : (
//                     <h3 style={{ margin: 0 }}>
//                       {settings?.siteName || "Bharat 19 Express"}
//                     </h3>
//                   )}
//                 </Link>
//               </div>

//               <p>
//                 {/* <span>{settings?.siteName || "Bharat 19 Express"}</span>{" "} */}
//                 {t(
//                   "footerDescription",
//                   "एक भरोसेमंद हिंदी न्यूज़ प्लेटफॉर्म है, हमारा उद्देश्य महत्वपूर्ण खबरों को सरल, स्पष्ट और तेज़ तरीके से आप तक पहुँचाना है।",
//                 )}
//               </p>
//             </div>
//           </div>

//           <div className="col-lg-8 col-md-6">
//             <div
//               className="contacts3"
//               style={{
//                 display: "flex",
//                 alignItems: "flex-start",
//                 justifyContent: "space-between",
//                 gap: "20px",
//                 flexWrap: "nowrap",
//               }}
//             >
//               <div
//                 className="single_contact3"
//                 style={{ flex: "1", minWidth: 0, margin: 0 }}
//               >
//                 <h6 style={{ fontWeight: "700" }}>{t("letsTalk", "Let's Talk")}</h6>

//                 {phoneNumbers.length > 0 ? (
//                   phoneNumbers.map((phone, index) => (
//                     <React.Fragment key={index}>
//                       <a href={`tel:${phone}`}>{phone}</a>
//                       {index < phoneNumbers.length - 1 && <br />}
//                     </React.Fragment>
//                   ))
//                 ) : (
//                   <span>-</span>
//                 )}
//               </div>

           
//               <div
//                 className="single_contact3"
//                 style={{ flex: "1", minWidth: 0, margin: 0 }}
//               >
//                 <h6 style={{ fontWeight: "700" }}>{t("letsChat", "Let's Chat")}</h6>

//                 {emails.length > 0 ? (
//                   emails.map((email, index) => (
//                     <React.Fragment key={index}>
//                       <a href={`mailto:${email}`}>{email}</a>
//                       {index < emails.length - 1 && <br />}
//                     </React.Fragment>
//                   ))
//                 ) : (
//                   <span>-</span>
//                 )}
//               </div>

//               <div
//                 className="single_contact3"
//                 style={{ flex: "1.3", minWidth: 0, margin: 0 }}
//               >
//                 <h6 style={{ fontWeight: "700" }}>{t("headquarters", "Headquarters")}</h6>

//                 <p style={{ margin: 0 }}>
//                   {settings?.address || "-"}
//                 </p>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       <FooterCopyright />
//     </div>
//   );
// };

// export default FooterAreaTwo;



import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import FooterCopyright from "../FooterCopyright";

const API = "https://api.bharat19express.com";

const footerResponsiveCSS = `

  /* Main footer */

  .b19-footer-two {
    width: 100%;
    padding-top: 20px !important;
    padding-bottom: 0 !important;
    margin-top: 0 !important;
    margin-bottom: 0 !important;
  }

  .b19-footer-two .single_footer3 {
    margin: 0 !important;
    padding: 0 !important;
    min-width: 0;
  }


  /* Footer logo */

  .b19-footer-two .logo {
    margin: 0 !important;
    padding: 0 !important;
    line-height: normal;
  }

  .b19-footer-two .logo a {
    display: inline-block;
    max-width: 100%;
    margin: 0 !important;
    padding: 0 !important;
  }

  .b19-footer-two .logo img {
    display: block;
    width: 250px;
    max-width: 100%;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .b19-footer-two .footer-description {
    margin: 8px 0 0 !important;
    padding: 0;
    line-height: 1.8;
    overflow-wrap: anywhere;
  }


  /* Desktop contact layout */

  .b19-footer-two .contacts3 {
    display: grid !important;

    grid-template-columns:
      minmax(0, 1fr)
      minmax(0, 1.3fr)
      minmax(0, 1.3fr);

    align-items: start !important;
    gap: 20px !important;

    width: 100%;
    min-width: 0;
    margin: 0 !important;
    padding: 0 !important;
  }

  .b19-footer-two .single_contact3 {
    width: auto !important;
    max-width: 100%;
    min-width: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .b19-footer-two .single_contact3 h6 {
    font-weight: 700;
    margin-bottom: 8px;
    line-height: 1.5;
  }


  /* Contact links */

  .b19-footer-two .single_contact3 a {
    display: block !important;
    width: 100%;
    max-width: 100%;

    margin: 0 !important;
    padding: 0 !important;

    line-height: 1.8;

    white-space: normal !important;
    overflow-wrap: anywhere !important;
    word-break: normal !important;

    text-decoration: none;
  }

  .b19-footer-two .single_contact3 p {
    width: 100%;
    max-width: 100%;
    margin: 0 !important;
    padding: 0 !important;

    line-height: 1.8;

    white-space: pre-line !important;
    overflow-wrap: anywhere !important;
    word-break: normal !important;
  }


@media (max-width: 991px) {

  /* Keep footer content inside container */

  .b19-footer-two > .container {
    width: 100% !important;
    max-width: 100% !important;
    padding-left: 15px !important;
    padding-right: 15px !important;
    box-sizing: border-box !important;
  }

  .b19-footer-two > .container > .row {
    width: 100% !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
  }

  .b19-footer-two > .container > .row > div {
    padding-left: 0 !important;
    padding-right: 0 !important;
    min-width: 0 !important;
    max-width: 100% !important;
  }

  /* Fix contact headings */

  .b19-footer-two .single_contact3 h6 {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    padding: 0 !important;
    margin-left: 0 !important;
    position: relative !important;
  }

  /* Remove existing theme marker positioning */

  .b19-footer-two .single_contact3 h6::after {
    display: none !important;
  }

  /* Display blue square inside container */

  .b19-footer-two .single_contact3 h6::before {
    content: "" !important;
    display: inline-block !important;
    position: static !important;

    width: 6px !important;
    height: 6px !important;
    flex-shrink: 0 !important;

    background: #2196f3 !important;

    margin: 0 !important;
    padding: 0 !important;
    transform: none !important;
  }
}


  /* Mobile responsive layout */

  @media (max-width: 767px) {

    .b19-footer-two {
      padding-top: 15px !important;
    }

    .b19-footer-two .container {
      width: 100%;
      max-width: 100%;
      padding-left: 15px;
      padding-right: 15px;
    }

    .b19-footer-two .logo img {
      width: 240px !important;
      max-width: 100% !important;
      height: auto !important;
    }

    .b19-footer-two .footer-description {
      font-size: 15px;
      line-height: 1.8;
      margin-bottom: 0 !important;
    }

    .b19-footer-two .contacts3 {
      display: grid !important;
      grid-template-columns: minmax(0, 1fr) !important;

      width: 100%;
      gap: 16px !important;

      margin-top: 18px !important;
      margin-bottom: 15px !important;

      padding: 0 !important;
    }

    .b19-footer-two .single_contact3 {
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;

      margin: 0 !important;
      padding: 0 !important;

      text-align: left;
    }

    .b19-footer-two .single_contact3 h6 {
      font-size: 17px;
      font-weight: 700;
      margin-bottom: 6px !important;
    }

    .b19-footer-two .single_contact3 a,
    .b19-footer-two .single_contact3 p {
      font-size: 14px;
      line-height: 1.8;

      white-space: normal !important;
      overflow-wrap: anywhere !important;
      word-break: normal !important;
    }

    .b19-footer-two .single_contact3 p {
      white-space: pre-line !important;
    }
  }

`;


const FooterAreaTwo = () => {

  const { t } = useTranslation();

  const [settings, setSettings] = useState(null);


  // Fetch site settings

  useEffect(() => {

    const controller = new AbortController();

    const fetchSiteSettings = async () => {
      try {

        const res = await fetch(
          `${API}/api/site-settings`,
          {
            signal: controller.signal,
          }
        );

        if (!res.ok) {
          throw new Error("Unable to load site settings");
        }

        const data = await res.json();

        if (
          !controller.signal.aborted &&
          data.success &&
          data.data
        ) {
          setSettings(data.data);
        }

      } catch (error) {

        if (error.name !== "AbortError") {
          console.error(
            "Site Settings API Error:",
            error
          );
        }

      }
    };

    fetchSiteSettings();

    return () => controller.abort();

  }, []);


  // Dynamic footer logo

  const footerLogo = settings?.footerLogo
    ? `${API}/uploads/images/${settings.footerLogo}`
    : "";


  // Dynamic phone numbers

  const phoneNumbers =
    typeof settings?.phone === "string"
      ? settings.phone
          .split(",")
          .map((phone) => phone.trim())
          .filter(Boolean)
      : [];


  // Dynamic email addresses

  const emails =
    typeof settings?.email === "string"
      ? settings.email
          .split(",")
          .map((email) => email.trim())
          .filter(Boolean)
      : [];


  return (

    <div className="footer footer_area3 white_bg b19-footer-two">

      <style>{footerResponsiveCSS}</style>

      <div className="container">

        <div className="row">


          {/* LOGO AND DESCRIPTION */}

          <div className="col-12 col-lg-4">

            <div className="single_footer3">


              {/* FOOTER LOGO */}

              <div className="logo">

                <Link to="/">

                  {footerLogo ? (

                    <img
                      src={footerLogo}
                      alt={
                        settings?.siteName ||
                        "Bharat 19 Express"
                      }
                    />

                  ) : (

                    <h3 style={{ margin: 0 }}>

                      {settings?.siteName ||
                        "Bharat 19 Express"}

                    </h3>

                  )}

                </Link>

              </div>


              {/* FOOTER DESCRIPTION */}

              <p className="footer-description">

                {t(
                  "footerDescription",
                  "एक भरोसेमंद हिंदी न्यूज़ प्लेटफॉर्म है, हमारा उद्देश्य महत्वपूर्ण खबरों को सरल, स्पष्ट और तेज़ तरीके से आप तक पहुँचाना है।"
                )}

              </p>

            </div>

          </div>


          {/* CONTACT INFORMATION */}

          <div className="col-12 col-lg-8">

            <div className="contacts3">


              {/* PHONE NUMBERS */}

              <div className="single_contact3">

                <h6>

                  {t("letsTalk", "Let's Talk")}

                </h6>

                {phoneNumbers.length > 0 ? (

                  phoneNumbers.map((phone, index) => (

                    <a
                      key={index}
                      href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    >
                      {phone}
                    </a>

                  ))

                ) : (

                  <span>-</span>

                )}

              </div>


              {/* EMAIL ADDRESSES */}

              <div className="single_contact3">

                <h6>

                  {t("letsChat", "Let's Chat")}

                </h6>

                {emails.length > 0 ? (

                  emails.map((email, index) => (

                    <a
                      key={index}
                      href={`mailto:${email}`}
                    >
                      {email}
                    </a>

                  ))

                ) : (

                  <span>-</span>

                )}

              </div>


              {/* HEADQUARTERS */}

              <div className="single_contact3">

                <h6>

                  {t("headquarters", "Headquarters")}

                </h6>

                <p>

                  {settings?.address || "-"}

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* COPYRIGHT */}

      <FooterCopyright />

    </div>

  );

};

export default FooterAreaTwo;