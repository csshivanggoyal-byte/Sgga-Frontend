import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Team() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false}}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-brand-dark text-center"
        >
          Our Team
        </motion.h2>

        <p className="mt-6 max-w-3xl mx-auto text-center text-gray-600">
          Our team comprises qualified professionals with deep expertise in
          corporate law, regulatory compliance and governance advisory.
        </p>

        {/* ================= TEAM MEMBER ================= */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="mt-20 grid md:grid-cols-[300px_1fr] gap-12 items-start"
        >
          {/* Photo */}
          <img
            src="/owner.png"
            alt="Team Member"
            className="w-full object-cover"
          />

          {/* Content */}
          <div>
            <h3 className="text-2xl font-semibold text-brand-dark">
              Shivang G Goyal
            </h3>

            <p className="mt-1 text-brand-blue font-medium">
              Founder & Proprietor | Company Secretary
            </p>

            <p className="mt-6 text-gray-700 leading-relaxed">
              Shivang G Goyal is an Law Graduate and Fellow Member of
              Institute of Company Secretaries of India and Proprietor of
              Shivang G Goyal & Associates.
            </p>

            <p className="mt-4 text-gray-700 leading-relaxed">
              He has expert knowledge on the compliances of Equity and Debt
              listed Companies. He possesses in-depth knowledge of handling
              Secretarial Audits and Due Diligence of various Listed Companies
              and Group Companies.
            </p>
            <p className="mt-4 text-gray-700 leading-relaxed">
              He has knowledge and experience in Corporate Governance and
              various Company Law matters. He has delivered lectures at various
              study circles and Seminars. He also handles the Drafting and
              Vetting of SPAS/SHAs/Investor Agreement
            </p>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="mt-20 border-t border-gray-200"></div>

        {/* ================= SECOND MEMBER (OPTIONAL TEMPLATE) ================= */}
        {/* Duplicate above block for more team members */}
      </div>
    </section>
    </motion.div>
  );
}
