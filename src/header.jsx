import React, { useLayoutEffect } from "react";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import "./App.css";

export default function Header() {
  const { t, i18n } = useTranslation();

  // Single state for theme
  const [isDark, setIsDark] = useState(false);

  const changeLanguage = (e) => {
    const newLang = e.target.value;
    i18n.changeLanguage(newLang);
    localStorage.setItem("appLanguage", newLang);
  };

  const toggleDarkMode = () => {
    setIsDark(true);
    localStorage.setItem("mode", "dark");
  };

  const toggleLightMode = () => {
    setIsDark(false);
    localStorage.setItem("mode", "light");
  };

  // Apply dark mode class to body when state or localStorage changes
  useLayoutEffect(() => {
    const savedMode = localStorage.getItem("mode");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Determine initial mode
    const darkModeEnabled = savedMode === "dark" || (!savedMode && prefersDark);
    setIsDark(darkModeEnabled);

    // Apply class to body
    if (darkModeEnabled) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, []);

  // Sync body class when isDark changes
  useLayoutEffect(() => {
    if (isDark) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDark]);

  return (
    <header style={{ padding: "10px" }}>
      <h1>{t("Logo")}</h1>
      <div className="header-content">
        <ul className="header-links">
          <li><a href="#">{t("headerLink1")}</a></li>
          <li><a href="#">{t("headerLink2")}</a></li>
          <li><a href="#">{t("headerLink3")}</a></li>
        </ul>
        <label>
          <select onChange={changeLanguage} value={i18n.language}>
            <option value="uz">Uzbek</option>
            <option value="en">English</option>
            <option value="ru">Русский</option>
          </select>
          {isDark ? (
            <button className="button_2" onClick={toggleLightMode}>
              Light Mode
            </button>
          ) : (
            <button className="button" onClick={toggleDarkMode}>
              Dark Mode
            </button>
          )}
        </label>
      </div>
    </header>
  );
}