/**
 * Navbar Component
 * 
 * Main navigation bar for the portfolio website.
 * Features:
 * - Fixed position at top of page
 * - Glassmorphism effect with blur
 * - Active section highlighting
 * - Smooth scroll navigation
 * - Mobile responsive with hamburger menu
 * - Theme toggle (dark/light mode)
 * - Glow effect on scroll
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Navigation Links Configuration
 * Each link maps to a section ID on the page
 */
const navLinks = [
  { name: "Home", id: "home" },
  { name: "Experience", id: "experience" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Education", id: "education" },
  { name: "Contact", id: "contact" },
];

export function Navbar() {
  // State for mobile menu open/closed
  const [isOpen, setIsOpen] = useState(false);
  
  // State for currently active/visible section
  const [activeSection, setActiveSection] = useState("home");
  
  // State to track if page has scrolled (for glow effect)
  const [scrolled, setScrolled] = useState(false);

  /**
   * Scroll event handler
   * - Detects which section is currently in view
   * - Updates active section for nav highlighting
   * - Triggers glow effect when scrolled past 50px
   */
  useEffect(() => {
    const handleScroll = () => {
      // Get all section elements
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 150; // Offset for early detection

      // Check if scrolled for glow effect
      setScrolled(window.scrollY > 50);

      // Find the current section (check from bottom to top)
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    // Add scroll listener
    window.addEventListener("scroll", handleScroll);
    
    // Cleanup on unmount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /**
   * Smooth scroll to a section and close mobile menu
   * @param id - The ID of the section to scroll to
   */
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false); // Close mobile menu after navigation
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 py-4 px-6"
    >
      <nav className="max-w-7xl mx-auto">
        {/* ========== MAIN NAV CONTAINER ========== */}
        {/* Glassmorphism container with conditional glow effect */}
        <div className={`glass-strong rounded-2xl px-6 py-3 flex items-center justify-between transition-all duration-500 ${
          scrolled 
            ? "shadow-[0_0_30px_rgba(139,92,246,0.3)] border border-primary/20" 
            : ""
        }`}>
          
          {/* Logo - Clickable to scroll to home */}
          <button onClick={() => scrollToSection("home")}>
            <Logo />
          </button>

          {/* ========== DESKTOP NAVIGATION ========== */}
          {/* Hidden on mobile (lg:flex), pill-shaped container */}
          <div className="hidden lg:flex items-center gap-1 bg-secondary/50 rounded-full p-1">
            {navLinks.map((link) => (
              <motion.button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="relative px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Active state pill background (animated) */}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-secondary pointer-events-none"
                    style={{ zIndex: 0 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                
                {/* Hover state background (non-active items) */}
                {activeSection !== link.id && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary/0 group-hover:bg-primary/10 pointer-events-none"
                    style={{ zIndex: 0 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
                
                {/* Decorative star icon */}
                <span className={`relative z-10 text-xs transition-all duration-300 group-hover:opacity-100 group-hover:text-primary ${activeSection === link.id ? "opacity-100" : "opacity-50"}`}>✦</span>
                
                {/* Link text */}
                <span className={`relative z-10 transition-all duration-300 group-hover:text-primary ${
                  activeSection === link.id
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}>
                  {link.name}
                </span>
                
                {/* Underline animation on hover */}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full transition-all duration-300 group-hover:w-3/4" />
              </motion.button>
            ))}
          </div>

          {/* ========== RIGHT SIDE CONTROLS ========== */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle (Dark/Light mode) */}
            <ThemeToggle />
            
            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 rounded-lg glass flex items-center justify-center text-foreground"
            >
              {isOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* ========== MOBILE NAVIGATION ========== */}
        {/* Animated dropdown menu for mobile devices */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-2 glass-strong rounded-2xl relative z-50"
            >
              <div className="p-4 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }} // Staggered animation
                  >
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.id)}
                      className={`block w-full text-left px-4 py-3 rounded-lg font-medium text-sm transition-all duration-300 cursor-pointer ${
                        activeSection === link.id
                          ? "text-primary bg-primary/10"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      <span className="mr-2 opacity-50">✦</span>
                      {link.name}
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
