<<<<<<< HEAD
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { useRef, MouseEvent } from "react";

import veridiaProject from "@/assets/veridia-project.png";
import resumecraftProject from "@/assets/resumecraft-project.png";
=======
/**
 * ProjectsSection Component
 * 
 * Displays a grid of featured projects with:
 * - Project thumbnail images
 * - Category badges
 * - Technology stack tags
 * - GitHub and Live Demo links
 * - Hover animations for interactivity
 */

import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

// Import project thumbnail images
import veridiaProject from "@/assets/veridia-project.png";
>>>>>>> 920dc1e1e1fafeea386a04d35a1c479478f0229b
import tourvistoProject from "@/assets/tourvisto-project.png";
import stemSafariProject from "@/assets/stem-safari-project.png";
import healthChatbotProject from "@/assets/health-chatbot-project.png";

<<<<<<< HEAD
=======
/**
 * Projects Data Array
 * Each project contains:
 * - title: Project name
 * - description: Brief overview of the project
 * - image: Thumbnail image (imported or URL)
 * - tech: Array of technologies used
 * - github: Link to source code
 * - demo: Link to live deployment
 * - category: Project type (Full-stack, Frontend, Backend)
 */
>>>>>>> 920dc1e1e1fafeea386a04d35a1c479478f0229b
const projects = [
  {
    title: "Smart Hiring & Applicant Tracking System",
    description: "A full-stack hiring platform built for streamlined recruitment, applicant tracking, and talent management.",
    image: veridiaProject,
    tech: ["React.js", "Tailwind CSS", "Axios", "Vite", "Node.js", "Express.js", "MongoDB", "Clerk"],
    github: "https://github.com/Vaishnotiwari12/Veridia_Hiring_Plateform",
    demo: "https://veridia-hiring-plateform.vercel.app/",
    category: "Full-stack",
  },
  {
<<<<<<< HEAD
    title: "ResumeCraftAI – ATS Resume Builder & Analyzer",
    description: "An AI-powered web application that helps job seekers create professional, ATS-friendly resumes with intelligent analysis, scoring, and actionable feedback.",
    image: resumecraftProject,
    tech: ["React 18", "TypeScript", "Tailwind CSS", "Supabase", "Google Gemini AI", "Zod", "Framer Motion"],
    github: "https://github.com/Vaishnotiwari12/ResumeCraftAI",
    demo: "https://www.resumescraftai.tech/",
    category: "Full-stack",
  },
  {
=======
>>>>>>> 920dc1e1e1fafeea386a04d35a1c479478f0229b
    title: "Tourvisto AI Travel Dashboard",
    description: "A modern AI-powered travel agency platform with admin dashboard featuring intelligent trip planning, booking management, and analytics powered by Gemini AI.",
    image: tourvistoProject,
    tech: ["React 19", "TypeScript", "Tailwind CSS", "Appwrite", "Gemini AI", "Syncfusion", "Sentry"],
    github: "https://github.com/Vaishnotiwari12/AI-Travel-dashboard",
    demo: "https://travel-agency-dashboard-lemon.vercel.app/",
    category: "Full-stack",
  },
  {
    title: "STEM Safari Learning Platform",
    description: "An educational platform connecting students (Class 6-12), teachers, and parents for interactive STEM learning and academic collaboration.",
    image: stemSafariProject,
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/Vaishnotiwari12/Stem_Safari",
    demo: "https://stem-safari.vercel.app/",
    category: "Frontend",
  },
  {
    title: "AI Public Health Chatbot",
    description: "A healthcare-focused chatbot providing AI-powered medical information and assistance with an interactive, user-friendly chat interface.",
    image: healthChatbotProject,
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Google Generative AI"],
    github: "https://github.com/Vaishnotiwari12/ai-public-health-chatbot",
    demo: "https://ai-public-health-chatbot.vercel.app/",
    category: "Frontend",
  },
  {
    title: "MERN Authentication Template (JWT)",
    description: "A production-ready MERN authentication starter with JWT, secure HTTP-only cookies, email verification, password reset, and session management.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop",
    tech: ["TypeScript", "Express", "MongoDB", "React", "React Query", "Resend", "JWT"],
    github: "https://github.com/Vaishnotiwari12/mern_authentication",
    demo: "",
    category: "Backend",
  },
];

<<<<<<< HEAD
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="group relative rounded-2xl overflow-hidden bg-card/80 backdrop-blur-xl border border-border/50 shadow-lg hover:shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.3)] transition-shadow duration-500"
    >
      {/* Shine overlay on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[linear-gradient(135deg,transparent_40%,hsl(var(--primary)/0.08)_50%,transparent_60%)] z-10" />

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary backdrop-blur-md border border-primary/20">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4 relative z-20">
        <h3 className="text-xl font-bold font-display group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-primary/10 text-primary border border-primary/10"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 pt-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300 group/link"
          >
            <FiGithub className="w-4 h-4 group-hover/link:scale-110 transition-transform" />
            Code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300 group/link"
            >
              <FiExternalLink className="w-4 h-4 group-hover/link:scale-110 transition-transform" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="min-h-screen flex items-center px-6 py-24" style={{ perspective: 1200 }}>
      <div className="max-w-7xl mx-auto w-full">
=======
export function ProjectsSection() {
  return (
    <section id="projects" className="min-h-screen flex items-center px-6 py-24">
      <div className="max-w-7xl mx-auto w-full">
        
        {/* ========== SECTION HEADER ========== */}
>>>>>>> 920dc1e1e1fafeea386a04d35a1c479478f0229b
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
<<<<<<< HEAD
          <p className="text-primary font-medium mb-2 tracking-wider uppercase text-sm">
            Portfolio Showcase
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
=======
          {/* Subtitle */}
          <p className="text-primary font-medium mb-2 tracking-wider uppercase text-sm">
            Portfolio Showcase
          </p>
          {/* Main Title with gradient text */}
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          {/* Description */}
>>>>>>> 920dc1e1e1fafeea386a04d35a1c479478f0229b
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of my recent work across various technologies and domains
          </p>
        </motion.div>

<<<<<<< HEAD
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
=======
        {/* ========== PROJECTS GRID ========== */}
        {/* 2-column grid on medium screens and up */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }} // Staggered animation
              className="group glass rounded-2xl overflow-hidden"
            >
              {/* ========== PROJECT IMAGE ========== */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Gradient overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                {/* Category badge */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary backdrop-blur-sm">
                  {project.category}
                </span>
              </div>

              {/* ========== PROJECT CONTENT ========== */}
              <div className="p-6 space-y-4">
                {/* Project Title - changes color on hover */}
                <h3 className="text-xl font-bold font-display group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                
                {/* Project Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* ========== TECHNOLOGY STACK ========== */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* ========== PROJECT LINKS ========== */}
                <div className="flex items-center gap-4 pt-2">
                  {/* GitHub Link */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    <FiGithub className="w-4 h-4" />
                    Code
                  </a>
                  {/* Live Demo Link */}
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    <FiExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.article>
>>>>>>> 920dc1e1e1fafeea386a04d35a1c479478f0229b
          ))}
        </div>
      </div>
    </section>
  );
}
