import { motion } from "framer-motion";
import { PageTransition } from "@/components/PageTransition";
import {
  SiReact, SiJavascript, SiHtml5, SiCss3, SiTailwindcss,
  SiNodedotjs, SiExpress, SiMongodb, SiJsonwebtokens,
  SiGit, SiGithub, SiPostman, SiVercel, SiRailway,
  SiTypescript, SiVite
} from "react-icons/si";
import { FiLayers, FiCode, FiServer, FiTool } from "react-icons/fi";

const skillCategories = [
  {
    title: "Frontend",
    icon: FiCode,
    color: "from-cyan-500 to-blue-500",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#1572B6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
    ],
  },
  {
    title: "Backend",
    icon: FiServer,
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#ffffff" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "JWT", icon: SiJsonwebtokens, color: "#D63AFF" },
    ],
  },
  {
    title: "Tools",
    icon: FiTool,
    color: "from-orange-500 to-red-500",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Vercel", icon: SiVercel, color: "#ffffff" },
      { name: "Railway", icon: SiRailway, color: "#0B0D0E" },
    ],
  },
  {
    title: "Other",
    icon: FiLayers,
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "REST APIs", icon: SiExpress, color: "#00D4FF" },
      { name: "MVC Pattern", icon: FiLayers, color: "#00D4FF" },
      { name: "Authentication", icon: SiJsonwebtokens, color: "#00D4FF" },
    ],
  },
];

export default function Skills() {
  return (
    <PageTransition>
      <section className="min-h-[calc(100vh-6rem)] px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
              My <span className="text-gradient">Expertise</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Turning ideas into impact with these skills and technologies
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1 }}
                className="glass rounded-2xl p-6 space-y-6"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center`}>
                    <category.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h2 className="text-2xl font-bold font-display">{category.title}</h2>
                </div>

                {/* Skills */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                      className="group flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-300"
                    >
                      <skill.icon 
                        className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" 
                        style={{ color: skill.color }}
                      />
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

      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      </div>
    </PageTransition>
  );
}
