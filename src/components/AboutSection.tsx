import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const AboutSection: React.FC = () => {
  const { t } = useTranslation();
  const paragraphs = t("about.text", { returnObjects: true }) as string[];

  return (
    <section className="section">
      <div className="container-custom space-y-5 pb-20">
        {paragraphs.map((paragraph, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.02,
              y: -3,
            }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 24,
            }}
            className="
              card
              card-hover
              group
              max-w-4xl
              mx-auto
              p-6
              md:p-7
              will-change-transform
            "
          >
            {/* Barra lateral */}
            <div className="card-accent" />

            {/* Glow */}
            <div className="card-glow" />

            <div className="relative flex items-start gap-5">
              {/* Número */}
              <motion.div
                whileHover={{
                  scale: 1.08,
                  rotate: 6,
                }}
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 20,
                }}
                className="
                  flex
                  items-center
                  justify-center
                  w-12
                  h-12
                  shrink-0
                  rounded-full
                  bg-primary
                  text-on-primary
                  border-2
                  border-primary
                  shadow-theme
                  font-bold
                  text-lg
                  transition-theme
                "
              >
                {String(index + 1).padStart(2, "0")}
              </motion.div>

              {/* Texto */}
              <p
                className="
                  text-foreground
                  text-base
                  md:text-lg
                  leading-7
                  md:leading-8
                  flex-1
                "
              >
                {paragraph}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;