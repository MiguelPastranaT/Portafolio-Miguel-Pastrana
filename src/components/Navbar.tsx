import React from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import LanguageSelector from "./LanguageSelector";
import ThemeToggle from "./ThemeToggle";

const Navbar: React.FC = () => {
  const { t } = useTranslation();

  const handleNavigate = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `
      transition-theme
      whitespace-nowrap
      ${
        isActive
          ? "text-primary font-semibold"
          : "text-foreground hover:text-primary"
      }
    `;

  return (
    <nav
      className="
        sticky
        top-0
        z-50
        bg-card
        border-b
        border-default
        shadow-theme
        transition-theme
      "
    >
      <div
        className="
          container-custom
          flex
          flex-wrap
          items-center
          justify-between
          gap-x-4
          gap-y-3
          py-3.5
          md:grid
          md:grid-cols-[1fr_auto_1fr]
          md:gap-x-6
          md:gap-y-0
          md:py-4
        "
      >
        {/* Logo */}
        <NavLink
          to="/"
          onClick={handleNavigate}
          className="
            text-xl
            sm:text-2xl
            font-bold
            text-primary
            transition-theme
            hover:opacity-80
            whitespace-nowrap
            shrink-0
            md:justify-self-start
          "
        >
          Miguel Pastrana
        </NavLink>

        {/* Menú */}
        <ul
          className="
            order-3
            md:order-none
            basis-full
            md:basis-auto
            flex
            items-center
            justify-center
            gap-5
            sm:gap-7
            lg:gap-8
            text-sm
            md:text-base
            font-medium
            min-w-0
            md:justify-self-center
          "
        >
          <li>
            <NavLink
              to="/skills"
              className={navLinkClass}
              onClick={handleNavigate}
            >
              {t("navbar.skills")}
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/projects"
              className={navLinkClass}
              onClick={handleNavigate}
            >
              {t("navbar.projects")}
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={navLinkClass}
              onClick={handleNavigate}
            >
              {t("navbar.contact")}
            </NavLink>
          </li>
        </ul>

        {/* Controles (móvil y escritorio) */}
        <div
          className="
            flex
            items-center
            gap-2.5
            sm:gap-3
            shrink-0
            md:justify-self-end
          "
        >
          <LanguageSelector />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;