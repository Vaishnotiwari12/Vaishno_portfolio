/**
 * SkillsSection Component
 * 
 * Displays technical skills organized by category:
 * - Languages: C, C++, JavaScript, TypeScript
 * - Frontend: React, Next.js, Tailwind CSS, HTML5, CSS3, Vite
 * - Backend: Node.js, Express.js, MongoDB, MySQL, PostgreSQL, Appwrite
 * - Tools: Git, GitHub, VS Code, Postman, Sentry, Vercel, Render
 * - Embedded: Embedded C, PIC16F877A, MPLAB X IDE, XC8 Compiler
 * 
 * Features:
 * - Animated skill cards with hover effects
 * - Color-coded category icons
 * - Individual skill items with brand colors
 */

import { motion } from "framer-motion";
import {
  SiReact, SiJavascript, SiHtml5, SiCss3, SiTailwindcss,
  SiNodedotjs, SiExpress, SiMongodb,
  SiGit, SiGithub, SiPostman, SiVercel,
  SiTypescript, SiVite, SiNextdotjs, SiMysql, SiPostgresql,
  SiAppwrite, SiSentry, SiRender, SiCplusplus, SiC,
  SiAmazon, SiDocker
} from "react-icons/si";
import { FiLayers, FiCode, FiServer, FiTool, FiCpu } from "react-icons/fi";
import { VscVscode } from "react-icons/vsc";

/**
 * Skill Categories Configuration
 * Each category contains:
 * - title: Category name
 * - icon: Category icon component
 * - color: Gradient color for the category header
 * - skills: Array of individual skills with name, icon, and brand color
 */
const skillCategories = [
  {
    title: "Languages",
    icon: FiCode,
    color: "from-yellow-500 to-orange-500", // Yellow-orange for languages
    skills: [
      { name: "C++", icon: SiCplusplus, color: "#00599C" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    ],
  },
  {
    title: "Frontend",
    icon: FiLayers,
    color: "from-cyan-500 to-blue-500", // Blue gradient for frontend
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#1572B6" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
    ],
  },
  {
    title: "Backend & Databases",
    icon: FiServer,
    color: "from-green-500 to-emerald-500", // Green gradient for backend
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#ffffff" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Appwrite", icon: SiAppwrite, color: "#FD366E" },
    ],
  },
  {
    title: "Tools & Deployment",
    icon: FiTool,
    color: "from-orange-500 to-red-500", // Orange gradient for tools
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff" },
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Sentry", icon: SiSentry, color: "#362D59" },
      { name: "Vercel", icon: SiVercel, color: "#ffffff" },
      { name: "Render", icon: SiRender, color: "#46E3B7" },
      { name: "AWS", icon: SiAmazon, color: "#FF9900" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
    ],
  },
  {
    title: "Embedded Systems",
    icon: FiCpu,
    color: "from-purple-500 to-pink-500", // Purple gradient for embedded
    skills: [
      { name: "Embedded C", icon: SiC, color: "#A8B9CC" },
      { name: "PIC16F877A", icon: FiCpu, color: "#00D4FF" },
      { name: "MPLAB X IDE", icon: FiCpu, color: "#EE3124" },
      { name: "XC8 Compiler", icon: FiCpu, color: "#00D4FF" },
    ],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="min-h-screen flex items-center px-6 py-24">
      <div className="max-w-7xl mx-auto w-full">
        
        {/* ========== SECTION HEADER ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I'm comfortable working with
          </p>
        </motion.div>

        {/* ========== SKILLS GRID ========== */}
        {/* 2-column layout on medium screens and up */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }} // Staggered animation
              whileHover={{ scale: 1.02 }} // Slight scale on hover
              className={`glass rounded-2xl p-8 space-y-6 transition-all duration-500 hover:shadow-[0_0_40px_rgba(139,92,246,0.25)] border border-transparent hover:border-primary/30`}
            >
              {/* ========== CATEGORY HEADER ========== */}
              <div className="flex items-center gap-4">
                {/* Category Icon with gradient background */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center shadow-lg`}>
                  <category.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold font-display">{category.title}</h3>
              </div>

              {/* ========== INDIVIDUAL SKILLS ========== */}
              {/* Grid layout: 2 columns on mobile, 3 on larger screens */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }} // Staggered within category
                    whileHover={{ scale: 1.05, y: -2 }} // Lift effect on hover
                    className="group flex items-center gap-3 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                  >
                    {/* Skill Icon with brand color and glow effect on hover */}
                    <skill.icon 
                      className="w-6 h-6 flex-shrink-0 transition-all duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_8px_currentColor]" 
                      style={{ color: skill.color }}
                    />
                    {/* Skill Name */}
                    <span className="text-sm font-medium text-foreground truncate">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
