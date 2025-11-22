import React from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300 pt-10 md:pt-14">
      {/* Founder & Team Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {/* Founder / Chairman */}
          <motion.div variants={fadeInUp}>
            <div className="flex items-center gap-4 mb-4">
              <img
                src="/images/dad.png"
                alt={t("footerSection.chairmanLine")}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-orange-600 shadow-lg"
              />
              <div>
                <h3 className="text-white text-xl md:text-2xl font-semibold">
                  {t("companyName")}
                </h3>
                <p className="text-orange-400 text-xs md:text-sm font-medium mt-1">
                  {t("footerSection.chairmanLine")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-300 leading-tight">
                  +91 95853 55139
                </p>
                <p className="text-sm text-gray-300 leading-tight">
                  +91 93448 92862
                </p>
              </div>
            </div>
          </motion.div>

          {/* Site Engineer 1 */}
          <motion.div variants={fadeInUp}>
            <div className="flex items-center gap-4 mb-3">
              <img
                src="/images/first.png"
                alt={t("footerSection.engineer1Name")}
                className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover border-2 border-orange-600 shadow-lg"
              />
              <div>
                <p className="text-orange-400 text-xs md:text-sm font-medium mb-1">
                  {t("footerSection.siteEngineerLabel")}
                </p>
                <h4 className="text-white text-base md:text-lg font-medium">
                  {t("footerSection.engineer1Name")}
                </h4>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
              <p className="text-sm text-gray-300 leading-tight">
                +91 95853 55139
              </p>
            </div>
          </motion.div>

          {/* Site Engineer 2 */}
          <motion.div variants={fadeInUp}>
            <div className="flex items-center gap-4 mb-3">
              <img
                src="/images/second.png"
                alt={t("footerSection.engineer2Name")}
                className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover border-2 border-orange-600 shadow-lg"
              />
              <div>
                <p className="text-orange-400 text-xs md:text-sm font-medium mb-1">
                  {t("footerSection.siteEngineerLabel")}
                </p>
                <h4 className="text-white text-base md:text-lg font-medium">
                  {t("footerSection.engineer2Name")}
                </h4>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
              <p className="text-sm text-gray-300 leading-tight">
                +91 93425 30214
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-800"></div>

      {/* Bottom Footer */}
      <div className="py-6 md:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between text-sm">
        {/* Left - Copyright */}
        <p className="mb-3 md:mb-0 text-center md:text-left">
          {t("footerSection.copyright", { year })}{" "}
          <span className="font-semibold text-white">
            {t("footerSection.companyLegal")}
          </span>
        </p>

        {/* Center - Links */}
        <div className="flex space-x-4 md:space-x-6 text-center text-gray-400">
          <a
            href="/privacy-policy"
            className="hover:text-orange-500 transition-colors"
          >
            {t("footerSection.privacy")}
          </a>
          <span className="text-gray-600">|</span>
          <a
            href="/terms-and-conditions"
            className="hover:text-orange-500 transition-colors"
          >
            {t("footerSection.terms")}
          </a>
        </div>

        {/* Right - Credits */}
        <p className="mt-3 md:mt-0 text-center md:text-right text-gray-400">
          {t("footerSection.designedBy")}{" "}
          <a className="text-orange-500 hover:underline font-medium cursor-pointer">
            {t("footerSection.designerName")}
          </a>
        </p>
      </div>
    </footer>
  );
}
