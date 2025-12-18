import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { servicesData } from "../data/servicesData";

export default function Services() {
  const [activeService, setActiveService] = useState(servicesData[0].id);
  const [openMobile, setOpenMobile] = useState(null);
  // 🔹 MODAL STATE
  const [modalItem, setModalItem] = useState(null);

  const activeData = servicesData.find(
    (service) => service.id === activeService
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
    <section className="bg-white relative">
      {/* ================= HERO ================= */}
      <section className="py-24 text-center px-6">
        <h1 className="text-4xl font-bold text-brand-dark">Our Services</h1>
        <p className="mt-4 max-w-2xl mx-auto text-gray-600">
          Comprehensive corporate, regulatory and advisory services delivered
          with clarity, precision and compliance.
        </p>
      </section>

      {/* ================= DESKTOP VIEW ================= */}
      <section className="hidden md:block max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-[300px_1fr] gap-16">
          {/* LEFT CATEGORY LIST */}
          <aside className="sticky top-28 self-start">
            <ul className="space-y-4">
              {servicesData.map((service) => (
                <li
                  key={service.id}
                  onClick={() => setActiveService(service.id)}
                  className={`cursor-pointer pl-4 border-l-4 transition-all ${
                    activeService === service.id
                      ? "border-brand-blue text-brand-blue font-medium"
                      : "border-transparent text-gray-600 hover:text-brand-blue"
                  }`}
                >
                  {service.title}
                </li>
              ))}
            </ul>
          </aside>

          {/* RIGHT CONTENT */}
          <motion.div
            key={activeService}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-3xl font-semibold text-brand-dark">
              {activeData.title}
            </h2>

            <div className="mt-10 space-y-10">
              {activeData.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="text-xl font-semibold text-brand-blue">
                    {section.heading}
                  </h3>

                  <ul className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-2 list-disc list-inside text-gray-700">
                    {section.items.map((item) => (
                      <li
                        key={item.title}
                        onClick={() =>
                          setModalItem({
                            service: activeData.title,
                            section: section.heading,
                            title: item.title,
                            detail: item.detail,
                          })
                        }
                        className="cursor-pointer hover:text-brand-blue"
                      >
                        {item.title}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= MOBILE VIEW ================= */}
      <section className="md:hidden max-w-3xl mx-auto px-6 pb-24">
        <div className="space-y-4">
          {servicesData.map((service) => {
            const isOpen = openMobile === service.id;

            return (
              <div key={service.id} className="border border-gray-200">
                <button
                  onClick={() => setOpenMobile(isOpen ? null : service.id)}
                  className="w-full flex justify-between items-center px-5 py-4 text-left"
                >
                  <span
                    className={`font-medium ${
                      isOpen ? "text-brand-blue" : "text-brand-dark"
                    }`}
                  >
                    {service.title}
                  </span>
                  <span className="text-xl">{isOpen ? "−" : "+"}</span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden px-5 pb-5"
                    >
                      {service.sections.map((section) => (
                        <div key={section.heading} className="mt-6">
                          <h4 className="font-semibold text-brand-blue">
                            {section.heading}
                          </h4>

                          <ul className="mt-3 space-y-1 list-disc list-inside text-gray-700">
                            {section.items.map((item) => (
                              <li
                                key={item.title}
                                onClick={() =>
                                  setModalItem({
                                    service: service.title,
                                    section: section.heading,
                                    title: item.title,
                                    detail: item.detail,
                                  })
                                }
                                className="cursor-pointer hover:text-brand-blue"
                              >
                                {item.title}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= GLASS MODAL ================= */}
      <AnimatePresence>
        {modalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ duration: 0.3 }}
              className="max-w-xl w-full rounded-2xl bg-white/80 backdrop-blur-xl shadow-xl p-10"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-semibold">{modalItem.title}</h3>

                  <p className="mt-4 text-gray-700 text-xl">
                    {modalItem.detail}
                  </p>
                </div>

                <button
                  onClick={() => setModalItem(null)}
                  className="text-gray-500 hover:text-black"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
    </motion.div>
  );
}
