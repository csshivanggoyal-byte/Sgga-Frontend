import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between gap-6">

        {/* BRAND */}
        <div>
          <h3 className="font-semibold">SGGA</h3>
          <p className="text-sm text-gray-600 mt-2">
            Company Secretarial services • ROC filings • Compliance & advisory
          </p>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-medium text-sm">Contact</h4>
          <ul className="mt-2 text-sm text-gray-600 space-y-2">
            <li>
              Email:{" "}
              <a
                href="mailto:shivanggoyal@sgga.in"
                className="text-brand-blue hover:underline"
              >
                shivanggoyal@sgga.in
              </a>
            </li>

            <li>
              Phone:{" "}
              <a
                href="tel:+918007765722"
                className="text-brand-blue hover:underline"
              >
                +91 80077 65722
              </a>
            </li>

            <li>
              WhatsApp:{" "}
              <a
                href="https://wa.me/918007765722"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-blue hover:underline"
              >
                Chat on WhatsApp - +91 80077 65722
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-4 text-xs text-gray-500">
          © {new Date().getFullYear()} SGGA. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
