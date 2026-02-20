import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiDownload, FiMail, FiMapPin, FiX, FiBriefcase } from "react-icons/fi";

export function HireWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating trigger */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring" }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:opacity-90 transition-opacity"
        aria-label="Hire me"
      >
        {isOpen ? <FiX className="w-5 h-5" /> : <FiBriefcase className="w-5 h-5" />}
      </motion.button>

      {/* Widget panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-72 glass-strong rounded-2xl p-5 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-lg font-bold text-primary">V</span>
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm">Vaishno Tiwari</h4>
                <div className="flex items-center gap-1">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
                  </span>
                  <span className="text-xs text-green-500">Open to work</span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="space-y-2 mb-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <FiBriefcase className="w-3.5 h-3.5 text-primary" />
                <span>Full Stack Developer</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMapPin className="w-3.5 h-3.5 text-primary" />
                <span>India · Remote</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <a
                href="mailto:vaishnotiwari12@gmail.com"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <FiMail className="w-4 h-4" />
                Contact Me
              </a>
              <a
                href="/Vaishno_Resume.pdf"
                download="Vaishno_Tiwari_Resume.pdf"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-border text-foreground text-sm font-semibold hover:bg-muted transition-colors"
              >
                <FiDownload className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
