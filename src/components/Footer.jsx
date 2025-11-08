import React from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function Footer() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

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
            <h3 className="text-white text-2xl font-semibold mb-1">
              MNR Builders
            </h3>
            <p className="text-orange-400 text-sm font-medium mb-4">
              M. SAKTHI VEL — Chairman
            </p>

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
            <p className="text-orange-400 text-sm font-medium mb-1">
              Site Engineer
            </p>
            <h4 className="text-white text-lg font-medium mb-3">
              S. NANTHA KUMAR
            </h4>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
              <p className="text-sm text-gray-300 leading-tight">
                +91 95853 55139
              </p>
            </div>
          </motion.div>

          {/* Site Engineer 2 */}
          <motion.div variants={fadeInUp}>
            <p className="text-orange-400 text-sm font-medium mb-1">
              Site Engineer
            </p>
            <h4 className="text-white text-lg font-medium mb-3">
              S. MUTHU MANGALESHWARAN
            </h4>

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
          © {new Date().getFullYear()} All Rights Reserved,{" "}
          <span className="font-semibold text-white">
            MNR Builders Pvt. Ltd.
          </span>
        </p>

        {/* Center - Links */}
        <div className="flex space-x-4 md:space-x-6 text-center text-gray-400">
          <a
            href="/privacy-policy"
            className="hover:text-orange-500 transition-colors"
          >
            Privacy Policy
          </a>
          <span className="text-gray-600">|</span>
          <a
            href="/terms-and-conditions"
            className="hover:text-orange-500 transition-colors"
          >
            Website Terms & Conditions
          </a>
        </div>

        {/* Right - Credits */}
        <p className="mt-3 md:mt-0 text-center md:text-right text-gray-400">
          Website Designed & Developed by{" "}
          <a className="text-orange-500 hover:underline font-medium cursor-pointer">
            Mizah
          </a>
        </p>
      </div>
    </footer>
  );
}
