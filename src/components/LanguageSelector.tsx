import React from "react";
import { useTranslation } from "react-i18next";

const LanguageSelector: React.FC = () => {
  const { i18n } = useTranslation();

  const handleLanguageChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const language = e.target.value;

    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  };

  return (
    <select
      value={i18n.language}
      onChange={handleLanguageChange}
      aria-label="Seleccionar idioma"
      className="
        bg-card
        text-foreground
        border
        border-default
        rounded-lg

        w-auto
        max-w-[6.75rem]
        sm:max-w-none

        px-2
        py-1.5
        sm:px-3
        sm:py-2

        text-xs
        sm:text-sm
        leading-tight

        shadow-theme
        transition-theme

        focus:outline-none
        focus:ring-2
        focus:ring-[var(--primary)]

        hover:border-[var(--primary)]
        cursor-pointer
      "
    >
      <option value="es">🇪🇸 ES</option>
      <option value="en">🇺🇸 EN</option>
    </select>
  );
};

export default LanguageSelector;