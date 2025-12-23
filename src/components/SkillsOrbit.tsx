import { motion } from "framer-motion";
import { 
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript, 
  SiTypescript, SiGit, SiDocker, SiTailwindcss, SiPostman 
} from "react-icons/si";

const outerSkills = [
  { icon: SiReact, name: "React", color: "#61DAFB" },
  { icon: SiNodedotjs, name: "Node.js", color: "#339933" },
  { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
  { icon: SiExpress, name: "Express", color: "#ffffff" },
  { icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
  { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
];

const innerSkills = [
  { icon: SiGit, name: "Git", color: "#F05032" },
  { icon: SiDocker, name: "Docker", color: "#2496ED" },
  { icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
  { icon: SiPostman, name: "Postman", color: "#FF6C37" },
];

export function SkillsOrbit() {
  return (
    <div className="relative w-[350px] h-[350px] md:w-[450px] md:h-[450px]">
      {/* Center text */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <h3 className="text-2xl md:text-3xl font-bold text-gradient">SKILLS</h3>
      </div>

      {/* Orbit rings */}
      <svg className="absolute inset-0 w-full h-full animate-orbit" viewBox="0 0 450 450">
        <circle cx="225" cy="225" r="160" fill="none" stroke="currentColor" strokeDasharray="4 4" className="text-border/40" />
      </svg>
      <svg className="absolute inset-0 w-full h-full animate-reverse-orbit" viewBox="0 0 450 450">
        <circle cx="225" cy="225" r="100" fill="none" stroke="currentColor" strokeDasharray="4 4" className="text-border/30" />
      </svg>

      {/* Outer orbit skills */}
      {outerSkills.map((skill, index) => {
        const angle = (360 / outerSkills.length) * index - 90;
        const radian = (angle * Math.PI) / 180;
        const radius = 35; // percentage from center
        const x = 50 + Math.cos(radian) * radius;
        const y = 50 + Math.sin(radian) * radius;
        
        return (
          <motion.div
            key={skill.name}
            className="absolute w-12 h-12 md:w-14 md:h-14"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            whileHover={{ scale: 1.2 }}
          >
            <div
              className="w-full h-full rounded-xl glass flex items-center justify-center cursor-pointer hover:glow-soft transition-all duration-300"
              style={{ boxShadow: `0 0 15px ${skill.color}25` }}
            >
              <skill.icon 
                className="w-6 h-6 md:w-7 md:h-7" 
                style={{ color: skill.color }}
              />
            </div>
          </motion.div>
        );
      })}

      {/* Inner orbit skills */}
      {innerSkills.map((skill, index) => {
        const angle = (360 / innerSkills.length) * index - 45;
        const radian = (angle * Math.PI) / 180;
        const radius = 22; // percentage from center
        const x = 50 + Math.cos(radian) * radius;
        const y = 50 + Math.sin(radian) * radius;
        
        return (
          <motion.div
            key={skill.name}
            className="absolute w-10 h-10 md:w-12 md:h-12"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
            whileHover={{ scale: 1.2 }}
          >
            <div
              className="w-full h-full rounded-xl glass flex items-center justify-center cursor-pointer hover:glow-soft transition-all duration-300"
              style={{ boxShadow: `0 0 15px ${skill.color}25` }}
            >
              <skill.icon 
                className="w-5 h-5 md:w-6 md:h-6" 
                style={{ color: skill.color }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
