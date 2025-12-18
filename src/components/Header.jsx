import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `block px-3 py-2 text-semibold font-medium border-b-2 ${
      isActive
        ? "border-brand-blue text-brand-blue"
        : "border-transparent text-gray-700 hover:text-brand-blue"
    }`;

  return (
    <header className="bg-white border-b-4 border-brand-blue sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-7">
        <div className="flex items-center justify-between h-24">

          {/* Brand */}
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-brand-blue text-white font-bold flex items-center justify-center text-lg">
              SGGA
            </div>
            <div>
              <div className="text-lg font-semibold text-brand-dark">
                Shivang G Goyal & Associates
              </div>
              <div className="text-xs uppercase tracking-wide text-gray-500">
                Company Secretaries
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-4">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/about" className={linkClass}>About</NavLink>
            <NavLink to="/team" className={linkClass}>Team</NavLink>
            <NavLink to="/services" className={linkClass}>Services</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-700 focus:outline-none"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="px-6 py-4 space-y-2">
            <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/about" className={linkClass} onClick={() => setOpen(false)}>
              About
            </NavLink>
            <NavLink to="/team" className={linkClass} onClick={() => setOpen(false)}>
              Team
            </NavLink>
            <NavLink to="/services" className={linkClass} onClick={() => setOpen(false)}>
              Services
            </NavLink>
            <NavLink to="/contact" className={linkClass} onClick={() => setOpen(false)}>
              Contact
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
