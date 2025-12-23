/**
 * Footer Component
 * 
 * The footer section of the portfolio website.
 * Features:
 * - Real-time IST clock (updates every second)
 * - Simulated visitor counter
 * - Location display
 * - Large decorative name
 * - Social media links
 * - Copyright notice
 */

import { useState, useEffect } from "react";
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiUsers, FiClock, FiMapPin } from "react-icons/fi";

/**
 * Social Media Links Configuration
 * Each link contains icon component, href URL, and label for accessibility
 */
const socialLinks = [
  { icon: FiGithub, href: "https://github.com/Vaishnotiwari12", label: "GitHub" },
  { icon: FiLinkedin, href: "https://www.linkedin.com/in/vaishno-prakash-tiwari-989033252/", label: "LinkedIn" },
  { icon: FiMail, href: "mailto:vaishnotiwari12@gmail.com", label: "Email" },
];

export function Footer() {
  // State for real-time clock
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Simulated visitor count (random number between 1200-1700)
  // Note: In production, this would be fetched from an analytics service
  const [visitorCount] = useState(() => Math.floor(Math.random() * 500) + 1200);

  /**
   * Real-time clock effect
   * Updates every second to show current IST time
   */
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, []);

  /**
   * Format time to IST (Indian Standard Time)
   * @param date - Date object to format
   * @returns Formatted time string in 12-hour format
   */
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });
  };

  return (
    <footer className="py-8 px-6 border-t border-border/50">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
        
        {/* ========== STATS ROW ========== */}
        {/* Displays visitor count, current IST time, and location */}
        <div className="flex flex-wrap justify-center gap-8 text-base md:text-lg">
          
          {/* Visitor Counter */}
          <div className="flex items-center gap-2">
            <FiUsers className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground">Visitors:</span>
            <span className="font-semibold text-foreground">{visitorCount.toLocaleString()}</span>
          </div>
          
          {/* Real-time IST Clock */}
          <div className="flex items-center gap-2">
            <FiClock className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground">IST:</span>
            <span className="font-mono font-semibold text-foreground">{formatTime(currentTime)}</span>
          </div>
          
          {/* Location Display */}
          <div className="flex items-center gap-2">
            <FiMapPin className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground">Location:</span>
            <span className="font-semibold text-foreground">India</span>
          </div>
        </div>

        {/* ========== LARGE DECORATIVE NAME ========== */}
        {/* Low opacity text for visual interest */}
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-wide text-foreground/20 select-none">
          VAISHNO TIWARI
        </h2>
        
        {/* ========== BOTTOM ROW ========== */}
        {/* Copyright and social links */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4">
          
          {/* Copyright Notice */}
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span>© 2025 Made with</span>
            <FiHeart className="w-4 h-4 text-primary" />
          </div>

          {/* Social Media Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-soft transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
