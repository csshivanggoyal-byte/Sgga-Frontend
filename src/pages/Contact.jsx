import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = "918007765722"; // 🔴 client WhatsApp number

    const message = `
New Website Enquiry - SGGA Associates

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}

Requirement:
${form.message}
    `;

    const encodedMessage = encodeURIComponent(message);

    window.open(
      `https://wa.me/${918007765722}?text=${encodedMessage}`,
      "_blank"
    );

    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
    <section className="bg-white">
      {/* ================= HERO ================= */}
      <section className="py-20 text-center px-6 border-b border-gray-100">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-brand-dark"
        >
          Contact Us
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mt-4 max-w-2xl mx-auto text-gray-600"
        >
          Get in touch with us for professional corporate, regulatory and
          advisory assistance.
        </motion.p>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-20 items-start">
          {/* LEFT INFO */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold text-brand-dark">
              Let’s Discuss Your Requirements
            </h2>

            <p className="mt-6 text-gray-700 leading-relaxed">
              Shivang G Goyal & Associates provides reliable, timely and
              practical advisory services across company law, securities
              regulations and FEMA compliances.
            </p>

            {/* CLICKABLE CONTACT DETAILS */}
            <div className="mt-10 space-y-4 text-gray-700">
              <p>
                <span className="font-medium text-brand-dark">Email:</span>{" "}
                <a
                  href="mailto:shivanggoyal@sgga.in"
                  className="text-brand-blue hover:underline"
                >
                  shivanggoyal@sgga.in
                </a>
              </p>

              <p>
                <span className="font-medium text-brand-dark">Phone:</span>{" "}
                <a
                  href="tel:+919876543210"
                  className="text-brand-blue hover:underline"
                >
                  +91 80077 65722
                </a>
              </p>

              <p>
                <span className="font-medium text-brand-dark">WhatsApp:</span>{" "}
                <a
                  href="https://wa.me/918007765722"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-blue hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </p>
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-gray-200 rounded-xl p-10 shadow-sm"
          >
            <h3 className="text-xl font-semibold text-brand-dark">
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Full Name"
                className="border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:border-brand-blue"
              />

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Email Address"
                className="border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:border-brand-blue"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:border-brand-blue"
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                required
                placeholder="Briefly describe your requirement"
                className="border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:border-brand-blue"
              />

              <button
                type="submit"
                className="mt-2 w-full py-3 bg-brand-blue text-white rounded-md font-medium hover:opacity-90 transition"
              >
                Send via WhatsApp
              </button>

              <p className="text-xs text-gray-500 text-center">
                You will be redirected to WhatsApp to send your enquiry.
              </p>
            </form>
          </motion.div>
        </div>
      </section>
    </section>
    </motion.div>
  );
}
