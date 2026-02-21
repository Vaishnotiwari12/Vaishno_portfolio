/**
 * EducationSection Component
 * 
 * Displays educational background including:
 * - Institution logo
 * - Degree and major
 * - Institution name
 * - Location and duration
 * - Academic performance (CGPA)
 * 
 * Features animated card with hover effects
 */

import { motion } from "framer-motion";
import { FiCalendar, FiMapPin, FiAward } from "react-icons/fi";

// Import college logo
import collegeLogo from "@/assets/rec-sonbhadra-logo.png";

export function EducationSection() {
  return (
    <section id="education" className="min-h-screen flex items-center px-6 py-24">
      <div className="max-w-5xl mx-auto w-full">
        
        {/* ========== SECTION HEADER ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            My <span className="text-gradient">Education</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My academic background in engineering
          </p>
        </motion.div>

        {/* ========== EDUCATION CARD ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02 }} // Slight scale on hover
          className="glass rounded-2xl p-8 hover:shadow-[0_0_40px_rgba(139,92,246,0.2)] transition-all duration-500 border border-transparent hover:border-primary/20"
        >
          <div className="flex flex-col md:flex-row gap-6 items-start">
            
            {/* ========== INSTITUTION LOGO ========== */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl bg-white p-2 flex items-center justify-center flex-shrink-0 shadow-lg">
              <img 
                src={collegeLogo} 
                alt="REC Sonbhadra Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            
            {/* ========== EDUCATION CONTENT ========== */}
            <div className="flex-1 space-y-4">
              
              {/* Degree & Institution */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold font-display text-foreground">
                  B.Tech (Electronics and Communication Engineering)
                </h3>
                <p className="text-primary font-semibold text-lg mt-1">
                  Rajkiya Engineering College Sonbhadra
                </p>
              </div>
              
              {/* Location & Duration */}
              <div className="flex flex-wrap gap-4 text-muted-foreground">
                {/* Location with map pin icon */}
                <span className="flex items-center gap-2">
                  <FiMapPin className="w-4 h-4 text-primary" />
                  Uttar Pradesh, India
                </span>
                {/* Duration with calendar icon */}
                <span className="flex items-center gap-2">
                  <FiCalendar className="w-4 h-4 text-primary" />
                  Nov 2022 - June 2026
                </span>
              </div>
              
              {/* ========== GRADE BADGE ========== */}
              {/* Displays CGPA with award icon */}
              <div className="flex items-center gap-3 pt-2">
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20">
                  <FiAward className="w-5 h-5 text-primary" />
<<<<<<< HEAD
                  <span className="font-semibold text-foreground">7.9 CGPA</span>
                  <span className="text-sm text-muted-foreground">(till 7th sem)</span>
=======
                  <span className="font-semibold text-foreground">7.8 CGPA</span>
                  <span className="text-sm text-muted-foreground">(till 6th sem)</span>
>>>>>>> 920dc1e1e1fafeea386a04d35a1c479478f0229b
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
