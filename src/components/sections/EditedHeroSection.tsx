/**
 * EditedHeroSection Component
 * 
 * This is the main hero section of the portfolio website.
 * Features:
 * - Animated code terminal with typing effect
 * - Rotating role titles with typewriter animation
 * - Floating tech icons in the background
 * - Social media links and resume download button
 * - Responsive design with different layouts for desktop/mobile
 */

import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiTerminal } from "react-icons/fi";
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si";
import { useState, useEffect } from "react";

/**
 * Code lines displayed in the terminal animation
 * Each line has text content and a color class for syntax highlighting
 */
const codeLines = [
  { text: 'const developer = {', color: 'text-purple-400' },
  { text: '  name: "Vaishno Tiwari",', color: 'text-green-400' },
  { text: '  role: "Full Stack Developer",', color: 'text-green-400' },
  { text: '  skills: ["React", "Node", "MongoDB"],', color: 'text-yellow-400' },
  { text: '  passion: "Building awesome apps",', color: 'text-green-400' },
  { text: '  coffee: true ☕', color: 'text-orange-400' },
  { text: '};', color: 'text-purple-400' },
  { text: '', color: '' },
  { text: 'developer.startCoding(); // 🚀', color: 'text-cyan-400' },
];

/**
 * Floating icons configuration
 * Each icon has position (x, y) and animation delay
 * These create a decorative background effect
 */
const floatingIcons = [
  { icon: "⚛️", delay: 0, x: "10%", y: "20%" },      // React icon
  { icon: "🟢", delay: 0.5, x: "80%", y: "15%" },   // Node.js green
  { icon: "🍃", delay: 1, x: "75%", y: "70%" },     // MongoDB leaf
  { icon: "📦", delay: 1.5, x: "15%", y: "75%" },   // Package/Module
  { icon: "🔷", delay: 2, x: "85%", y: "45%" },     // TypeScript blue
  { icon: "⚡", delay: 2.5, x: "5%", y: "50%" },    // Speed/Performance
];

/**
 * Array of roles for the typewriter effect
 * These cycle through automatically to showcase different skills
 */
const roles = [
  "Full Stack Developer",
  "React Expert", 
  "Node.js Developer",
  "MongoDB Specialist",
  "UI/UX Enthusiast"
];

export function EditedHeroSection() {
  // State for terminal typing animation
  const [displayedLines, setDisplayedLines] = useState<number>(0);  // Current line being typed
  const [currentChar, setCurrentChar] = useState<number>(0);        // Current character position
  
  // State for role typewriter effect
  const [roleIndex, setRoleIndex] = useState(0);      // Index of current role in roles array
  const [roleText, setRoleText] = useState("");       // Currently displayed text
  const [isDeleting, setIsDeleting] = useState(false); // Whether we're deleting or typing

  /**
   * Terminal Typing Effect
   * Simulates typing code character by character, line by line
   * Speed: 50ms per character, 200ms pause between lines
   */
  useEffect(() => {
    if (displayedLines < codeLines.length) {
      const lineLength = codeLines[displayedLines].text.length;
      
      if (currentChar < lineLength) {
        // Still typing current line - add next character
        const timer = setTimeout(() => setCurrentChar(c => c + 1), 50);
        return () => clearTimeout(timer);
      } else {
        // Line complete - move to next line
        const timer = setTimeout(() => {
          setDisplayedLines(l => l + 1);
          setCurrentChar(0);
        }, 200);
        return () => clearTimeout(timer);
      }
    }
  }, [displayedLines, currentChar]);

  /**
   * Role Typewriter Effect
   * Types out each role, pauses, then deletes before typing the next
   * Typing speed: 100ms, Deleting speed: 50ms, Pause: 2000ms
   */
  useEffect(() => {
    const currentRole = roles[roleIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing mode
        if (roleText.length < currentRole.length) {
          // Add next character
          setRoleText(currentRole.slice(0, roleText.length + 1));
        } else {
          // Finished typing - wait then start deleting
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Deleting mode
        if (roleText.length > 0) {
          // Remove last character
          setRoleText(roleText.slice(0, -1));
        } else {
          // Finished deleting - move to next role
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [roleText, isDeleting, roleIndex]);

  /**
   * Smooth scroll to a section by ID
   * Used for navigation within the page
   */
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center px-6 py-12 pt-24 relative overflow-hidden">
      
      {/* ========== FLOATING TECH ICONS ========== */}
      {/* Decorative animated icons in the background */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-4xl opacity-20 pointer-events-none"
          style={{ left: item.x, top: item.y }}
          animate={{
            y: [0, -20, 0],           // Float up and down
            rotate: [0, 10, -10, 0],  // Gentle rotation
          }}
          transition={{
            duration: 4,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* ========== GRADIENT BACKGROUND ORBS ========== */}
      {/* Large blurred circles for depth effect */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* ========== LEFT CONTENT - TEXT & BUTTONS ========== */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Status Badge - Shows availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass text-sm"
            >
              {/* Animated pulse indicator */}
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span>Available for opportunities</span>
            </motion.div>

            {/* Name with Gradient Effect */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-tight"
              >
                <span className="text-muted-foreground">Hello, I'm</span>
                <br />
                <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Vaishno Tiwari
                </span>
              </motion.h1>
              
              {/* Dynamic Role with Typewriter Effect */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-3"
              >
                <FiTerminal className="text-primary w-6 h-6" />
                <h2 className="text-xl md:text-2xl font-mono text-primary">
                  {roleText}
                  <span className="animate-pulse">|</span> {/* Blinking cursor */}
                </h2>
              </motion.div>
            </div>

            {/* Description Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-lg text-muted-foreground max-w-lg leading-relaxed"
            >
              Crafting digital experiences with <span className="text-primary font-semibold">React</span>, 
              <span className="text-green-500 font-semibold"> Node.js</span>, and 
              <span className="text-yellow-500 font-semibold"> MongoDB</span>. 
              Turning coffee into code since day one.
            </motion.p>

            {/* CTA Buttons - View Work & Download Resume */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              {/* Primary CTA - View Projects */}
              <button
                onClick={() => scrollToSection("projects")}
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-purple-600 text-primary-foreground font-semibold overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View My Work
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              
              {/* Secondary CTA - Download Resume */}
              <a
                href="/Vaishno_Resume.pdf"
                download="Vaishno_Tiwari_Resume.pdf"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-primary/50 font-semibold text-foreground transition-all duration-300 hover:bg-primary/10 hover:border-primary"
              >
                <FiDownload className="w-4 h-4" />
                Resume
              </a>
            </motion.div>

            {/* Social Media Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-4 pt-4"
            >
              {[
                { icon: FiGithub, href: "https://github.com/Vaishnotiwari12", label: "GitHub" },
                { icon: FiLinkedin, href: "https://www.linkedin.com/in/vaishno-prakash-tiwari-989033252/", label: "LinkedIn" },
                { icon: SiLeetcode, href: "https://leetcode.com", label: "LeetCode" },
                { icon: SiGeeksforgeeks, href: "https://geeksforgeeks.org", label: "GeeksforGeeks" },
                { icon: FiMail, href: "mailto:vaishnotiwari12@gmail.com", label: "Email" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* ========== RIGHT CONTENT - CODE TERMINAL ========== */}
          {/* Only visible on large screens (lg breakpoint) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Terminal Window Container */}
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-[#1e1e2e]">
                
                {/* Terminal Header - macOS style window controls */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#181825] border-b border-border/30">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />    {/* Close button */}
                    <div className="w-3 h-3 rounded-full bg-yellow-500" /> {/* Minimize button */}
                    <div className="w-3 h-3 rounded-full bg-green-500" />  {/* Maximize button */}
                  </div>
                  <span className="text-sm text-muted-foreground font-mono ml-2">developer.js</span>
                </div>
                
                {/* Terminal Content - Code with typing animation */}
                <div className="p-6 font-mono text-sm leading-relaxed min-h-[300px]">
                  {codeLines.slice(0, displayedLines + 1).map((line, index) => (
                    <div key={index} className={line.color}>
                      {/* Show partial text for current line, full text for completed lines */}
                      {index === displayedLines 
                        ? line.text.slice(0, currentChar) + (currentChar < line.text.length ? "▋" : "")
                        : line.text
                      }
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative Glow Effects */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary to-purple-600 rounded-xl opacity-20 blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-tr from-cyan-500 to-primary rounded-xl opacity-20 blur-xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
