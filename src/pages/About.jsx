import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
    <section className="bg-white">
      {/* ================= ABOUT HERO ================= */}
      <section
        className="relative min-h-[60vh] md:min-h-[70vh] flex items-center"
        style={{
          backgroundImage: "url('/about.png')",
          backgroundSize: "cover",
          backgroundPosition: "center right",
        }}
      >
        {/* ✅ Mobile readability overlay */}
        <div className="absolute inset-0 bg-white/50 md:bg-transparent"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pb-32 md:pb-40">
          <div className="max-w-xl">
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-bold text-black md:text-brand-dark"
            >
              About Us
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-6 text-base md:text-lg text-gray-800 md:text-gray-700 leading-relaxed"
            >
              Shivang G Goyal & Associates is a professional firm of Company
              Secretaries providing comprehensive corporate, regulatory and
              advisory services to businesses operating in today’s dynamic
              environment.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ================= OUR STORY ================= */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false}}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-3xl font-bold text-brand-dark text-center"
          >
            Our Story
          </motion.h2>

          {/* Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false}}
            className="mt-16 grid md:grid-cols-3 gap-12 relative"
          >
            {/* ================= COLUMN 1 ================= */}
            <motion.div
              variants={fadeUp}
              className="relative text-center md:text-left px-4"
            >
              <FaQuoteLeft className="absolute -top-6 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 text-5xl text-brand-blue/20" />

              <h3 className="text-lg font-semibold text-brand-dark relative z-10">
                What We Do
              </h3>
              <p className="mt-4 text-gray-600 leading-relaxed relative z-10">
                Shivang G Goyal & Associates provides comprehensive company
                secretarial, corporate law and regulatory advisory services,
                assisting businesses across sectors in meeting statutory and
                governance requirements effectively.
              </p>
            </motion.div>

            {/* Divider */}
            <div className="hidden md:block absolute left-1/3 top-0 h-full w-px bg-gray-300"></div>

            {/* ================= COLUMN 2 ================= */}
            <motion.div
              variants={fadeUp}
              className="relative text-center md:text-left px-4"
            >
              <FaQuoteLeft className="absolute -top-6 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 text-5xl text-brand-blue/20" />

              <h3 className="text-lg font-semibold text-brand-dark relative z-10">
                Our Mission
              </h3>
              <p className="mt-4 text-gray-600 leading-relaxed relative z-10">
                To be the leading advisory firm and preferred partner in helping
                our clients succeed in the world’s rapidly evolving markets.
              </p>
            </motion.div>

            {/* Divider */}
            <div className="hidden md:block absolute left-2/3 top-0 h-full w-px bg-gray-300"></div>

            {/* ================= COLUMN 3 ================= */}
            <motion.div
              variants={fadeUp}
              className="relative text-center md:text-left px-4"
            >
              <FaQuoteLeft className="absolute -top-6 left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 text-5xl text-brand-blue/20" />

              <h3 className="text-lg font-semibold text-brand-dark relative z-10">
                Our Vision
              </h3>
              <p className="mt-4 text-gray-600 leading-relaxed relative z-10">
                To build customer value by delivering best services and
                solutions in innovative and cost effective ways.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </section>
    </motion.div>
  );
}
