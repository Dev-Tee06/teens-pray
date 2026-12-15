import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import teenlogo from "../assets/teenlogo.webp";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Programs", path: "/programs" },
    { name: "Past Events", path: "/past-events" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? `py-2 ${
                open
                  ? "bg-transparent"
                  : "bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-100"
              }`
            : "bg-transparent py-4 md:py-6"
        }`}
      >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20 md:h-22">
        {/* Logo */}
        <NavLink
          to="/"
          className="home-logo flex items-center gap-2 z-50 relative shrink-0"
          onClick={() => setOpen(false)}
        >
          <img loading="lazy"
            src={teenlogo}
            alt="Teens Pray Logo"
            className="h-16 md:h-20 w-auto object-contain drop-shadow-sm transition-transform hover:scale-105"
          />
        </NavLink>

        {/* Desktop Links */}
        <div className="desktop-navigation hidden md:flex items-center gap-2 lg:gap-6 bg-white/70 backdrop-blur-md px-6 py-2.5 rounded-full border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)]">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative text-sm font-bold tracking-wide px-4 py-2 transition-colors duration-200 ${
                  isActive
                    ? "text-gray-900"
                    : "text-gray-500 hover:text-gray-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0.5 left-4 right-4 h-0.5 bg-orange-500 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center z-50">
          <a
            href="https://chat.whatsapp.com/C5xbPYMDNbJ5IvP0zQgjOW"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-full bg-orange-500 text-white font-bold text-sm shadow-[0_4px_12px_rgba(249,115,22,0.2)] hover:shadow-[0_6px_16px_rgba(249,115,22,0.3)] hover:-translate-y-0.5 transition duration-200"
          >
            Join Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`mobile-menu-toggle md:hidden relative z-50 focus:outline-none ${open ? "is-open" : ""} ${scrolled && !open ? "is-scrolled" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          type="button"
        >
          <div className="flex flex-col gap-1.5 w-6">
            <motion.span
              animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="h-0.5 w-full bg-current rounded"
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className="h-0.5 w-full bg-current rounded"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="h-0.5 w-full bg-current rounded"
            />
          </div>
        </button>

      </div>
    </nav>

    {/* Mobile Menu */}
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
          animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
          exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          className="mobile-menu fixed inset-0 z-40"
        >
          <div className="mobile-menu-inner">
            <div className="mobile-menu-top">
              <span className="mobile-menu-brand">TEENS <b>PRAY</b></span>
              <button type="button" className="mobile-menu-close" onClick={() => setOpen(false)} aria-label="Close menu">
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="mobile-menu-links">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.055, duration: 0.32 }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) => `mobile-menu-link ${isActive ? "active" : ""}`}
                    onClick={() => setOpen(false)}
                  >
                    <span className="mobile-menu-number">0{index + 1}</span>
                    <span>{link.name}</span>
                    <span className="mobile-menu-arrow" aria-hidden="true">↗</span>
                  </NavLink>
                </motion.div>
              ))}
            </div>
            <div className="mobile-menu-bottom">
              <p>Prayer. Purpose. Impact.</p>
              <a href="https://chat.whatsapp.com/C5xbPYMDNbJ5IvP0zQgjOW" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                Join the movement <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
