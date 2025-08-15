// Section.js
import React from "react";
import { useTranslation } from "react-i18next";
import image from "./assets/Rectangle 24.svg"; // Make sure this path is correct

export default function Section() {
  const { t } = useTranslation();

  return (
    <section className="section">
      <div className="section-left">
        <h2 className="h2">{t("sectionHeading")}</h2>
        <p className="p">{t("sectionSubtitle")}</p>
        <div className="button-box">
          <button className="more">{t("sectionButton")}</button>
        </div>
      </div>
      <div className="section-right">
        <img src={image} alt="Neon City Scene" />
      </div>
    </section>
  );
}
