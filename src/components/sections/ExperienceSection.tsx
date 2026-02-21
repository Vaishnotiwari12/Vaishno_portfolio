/**
 * ExperienceSection Component
 * 
 * Displays professional work experience with:
 * - Company logos
 * - Job titles and company names
 * - Location and time period
 * - Role descriptions
 * - Technologies used in each role
 * 
 * Features animated cards with hover effects
 */

import { motion } from "framer-motion";
import { FiCalendar, FiMapPin } from "react-icons/fi";

// Import company logo images
import veridiaLogo from "@/assets/veridia-logo.png";
import emertexLogo from "@/assets/emertex-logo.png";

/**
 * Experience Data Array
 * Each experience entry contains:
 * - title: Job position/role
 * - company: Company name
 * - location: Work location
 * - period: Employment duration
 * - description: Brief overview of responsibilities
 * - technologies: Array of technologies/tools used
 * - logo: Company logo image
 */
const experiences = [
  {
<<<<<<< HEAD
    title: "Web Development (Backend) Intern",
    company: "Notworking (MSME, Govt. of India)",
    location: "Remote",
    period: "Jan 2026 – Feb 2026",
    description: "Completed backend web development internship under MSME, Govt. of India. Worked on server-side development and API integration.",
    technologies: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JavaScript"],
    logo: null,
  },
  {
=======
>>>>>>> 920dc1e1e1fafeea386a04d35a1c479478f0229b
    title: "Full Stack Developer",
    company: "Veridia.io",
    location: "Bangalore, Remote",
    period: "Aug 2025 – Sep 2025",
    description: "Building scalable web applications using React, Node.js, and MongoDB. Implementing RESTful APIs and optimizing database performance.",
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "JavaScript"],
    logo: veridiaLogo,
  },
  {
    title: "Embedded Systems Intern",
    company: "Emertex Technologies Pvt. Ltd.",
    location: "Bengaluru, Remote",
    period: "May 2025 – June 2025",
    description: "Worked on embedded systems development using PIC microcontrollers and related development tools.",
    technologies: ["Embedded C", "C++", "PIC16F877A", "MPLAB X IDE", "PICSimLab", "XC8 Compiler"],
    logo: emertexLogo,
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="min-h-screen flex items-center px-6 py-24">
      <div className="max-w-7xl mx-auto w-full">
        
        {/* ========== SECTION HEADER ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            My <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My professional journey and the skills I've developed along the way
          </p>
        </motion.div>

        {/* ========== EXPERIENCE CARDS ========== */}
        {/* Centered layout with max width for readability */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1 }} // Staggered animation
              whileHover={{ scale: 1.02 }} // Slight scale on hover
              className="glass rounded-2xl p-8 hover:shadow-[0_0_40px_rgba(139,92,246,0.2)] transition-all duration-500 border border-transparent hover:border-primary/20"
            >
              <div className="flex flex-col md:flex-row gap-6 items-start">
                
                {/* ========== COMPANY LOGO ========== */}
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl bg-white p-2 flex items-center justify-center flex-shrink-0 shadow-lg">
<<<<<<< HEAD
                  {exp.logo ? (
                    <img 
                      src={exp.logo} 
                      alt={`${exp.company} Logo`} 
                      className="w-full h-full object-contain rounded-lg"
                    />
                  ) : (
                    <span className="text-3xl font-bold text-primary">
                      {exp.company.charAt(0)}
                    </span>
                  )}
=======
                  <img 
                    src={exp.logo} 
                    alt={`${exp.company} Logo`} 
                    className="w-full h-full object-contain rounded-lg"
                  />
>>>>>>> 920dc1e1e1fafeea386a04d35a1c479478f0229b
                </div>
                
                {/* ========== EXPERIENCE CONTENT ========== */}
                <div className="flex-1 space-y-4">
                  
                  {/* Job Title & Company */}
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold font-display text-foreground">
                      {exp.title}
                    </h3>
                    <p className="text-primary font-semibold text-lg mt-1">
                      {exp.company}
                    </p>
                  </div>
                  
                  {/* Location & Time Period */}
                  <div className="flex flex-wrap gap-4 text-muted-foreground">
                    {/* Location with map pin icon */}
                    <span className="flex items-center gap-2">
                      <FiMapPin className="w-4 h-4 text-primary" />
                      {exp.location}
                    </span>
                    {/* Time period with calendar icon */}
                    <span className="flex items-center gap-2">
                      <FiCalendar className="w-4 h-4 text-primary" />
                      {exp.period}
                    </span>
                  </div>
                  
                  {/* Role Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                  
                  {/* ========== TECHNOLOGIES USED ========== */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
