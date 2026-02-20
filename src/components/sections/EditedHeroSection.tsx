import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiTerminal } from "react-icons/fi";
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si";
import { useState, useEffect } from "react";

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

const roles = [
  "Full Stack Developer",
  "React Expert",
  "Node.js Developer",
  "MongoDB Specialist",
  "UI/UX Enthusiast"
];

export function EditedHeroSection() {
  const [displayedLines, setDisplayedLines] = useState<number>(0);
  const [currentChar, setCurrentChar] = useState<number>(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (displayedLines < codeLines.length) {
      const lineLength = codeLines[displayedLines].text.length;
      if (currentChar < lineLength) {
        const timer = setTimeout(() => setCurrentChar(c => c + 1), 50);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setDisplayedLines(l => l + 1);
          setCurrentChar(0);
        }, 200);
        return () => clearTimeout(timer);
      }
    }
  }, [displayedLines, currentChar]);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (roleText.length < currentRole.length) {
          setRoleText(currentRole.slice(0, roleText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (roleText.length > 0) {
          setRoleText(roleText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [roleText, isDeleting, roleIndex]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center px-6 py-12 pt-24 relative overflow-hidden">
      {/* Subtle background accent — single, understated */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-[140px] -z-10" />

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-7"
          >
            {/* Status */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-muted-foreground">Available for opportunities</span>
            </motion.div>

            {/* Heading */}
            <div className="space-y-3">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-[1.1]">
                <span className="text-muted-foreground">Hello, I'm</span>
                <br />
                <span className="text-primary">Vaishno Tiwari</span>
              </h1>

              {/* Typewriter role */}
              <div className="flex items-center gap-2.5">
                <FiTerminal className="text-primary/70 w-5 h-5" />
                <h2 className="text-lg md:text-xl font-mono text-muted-foreground">
                  {roleText}
                  <span className="animate-pulse text-primary">|</span>
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className="text-base text-muted-foreground max-w-md leading-relaxed">
              Crafting digital experiences with <span className="text-foreground font-medium">React</span>,{" "}
              <span className="text-foreground font-medium">Node.js</span>, and{" "}
              <span className="text-foreground font-medium">MongoDB</span>.
              Turning ideas into polished, performant applications.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => scrollToSection("projects")}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold transition-all duration-200 hover:opacity-90"
              >
                View My Work
                <FiArrowRight className="group-hover:translate-x-0.5 transition-transform" />
              </button>
              <a
                href="/Vaishno_Resume.pdf"
                download="Vaishno_Tiwari_Resume.pdf"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-border font-semibold text-foreground transition-all duration-200 hover:bg-muted"
              >
                <FiDownload className="w-4 h-4" />
                Resume
              </a>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: FiGithub, href: "https://github.com/Vaishnotiwari12", label: "GitHub" },
                { icon: FiLinkedin, href: "https://www.linkedin.com/in/vaishno-prakash-tiwari-989033252/", label: "LinkedIn" },
                { icon: SiLeetcode, href: "https://leetcode.com", label: "LeetCode" },
                { icon: SiGeeksforgeeks, href: "https://geeksforgeeks.org", label: "GeeksforGeeks" },
                { icon: FiMail, href: "mailto:vaishnotiwari12@gmail.com", label: "Email" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Code Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="rounded-2xl overflow-hidden border border-border/60 bg-[#1e1e2e] shadow-xl">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#181825] border-b border-border/30">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                  <div className="w-3 h-3 rounded-full bg-green-400/80" />
                </div>
                <span className="text-xs text-muted-foreground font-mono ml-2">developer.js</span>
              </div>
              {/* Terminal content */}
              <div className="p-6 font-mono text-sm leading-relaxed min-h-[280px]">
                {codeLines.slice(0, displayedLines + 1).map((line, index) => (
                  <div key={index} className={line.color}>
                    {index === displayedLines
                      ? line.text.slice(0, currentChar) + (currentChar < line.text.length ? "▋" : "")
                      : line.text}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
