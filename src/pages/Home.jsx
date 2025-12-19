import { motion, useScroll, useTransform } from "framer-motion";
import { ReactTyped } from "react-typed";
import { Link } from "react-router-dom";

export default function Home() {
  // Parallax logic
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 300], [0, 80]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
      <section className="relative h-[90vh] overflow-hidden flex items-center">
        {/* Parallax Background */}
        <motion.div style={{ y: yBg }} className="absolute inset-0">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: "url('/hero-boardroom.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </motion.div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-brand-dark/75"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Shivang G Goyal & Associates
          </motion.h1>

          {/* Typed line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-xl md:text-2xl text-brand-light font-medium"
          >
            <ReactTyped
              strings={[
                "Company Secretaries",
                "Corporate Compliance Experts",
                "Governance & Regulatory Advisors",
              ]}
              typeSpeed={70}
              backSpeed={50}
              backDelay={2500}
              loop
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-6 max-w-xl text-lg text-gray-200"
          >
            A leading advisory firm delivering corporate compliance, governance
            and regulatory solutions to businesses in an evolving market
            environment.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex gap-4"
          >
            <Link
              to="/services"
              className="px-6 py-3 bg-brand-blue text-white font-medium
                       hover:bg-white hover:text-brand-blue 
                       transition-all duration-200 ease-out 
                       hover:opacity-90
focus:ring-2 focus:ring-brand-blue/40"
            >
              Our Services
            </Link>

            <Link
              to="/contact"
              className="px-6 py-3 border-2 border-white text-white font-medium
                       hover:bg-white hover:text-brand-dark
                       transition-all duration-200"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
