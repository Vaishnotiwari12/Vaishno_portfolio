import { motion } from "framer-motion";
import { FiBook, FiAward, FiCode, FiTrendingUp } from "react-icons/fi";
import { PageTransition } from "@/components/PageTransition";

const educationData = [
  {
    icon: FiBook,
    title: "B.Tech in Electronics Engineering",
    subtitle: "Engineering College",
    description: "Strong foundation in electronics with a passion-driven transition to software development.",
    period: "2019 - 2023",
  },
];

const achievements = [
  {
    icon: FiAward,
    title: "Smart India Hackathon (SIH)",
    description: "Participated in India's largest hackathon, developing innovative solutions for real-world problems.",
  },
  {
    icon: FiCode,
    title: "Self-taught Full Stack Developer",
    description: "Mastered full stack development through dedicated self-learning, online courses, and hands-on projects.",
  },
  {
    icon: FiTrendingUp,
    title: "Continuous Learning",
    description: "Constantly exploring new technologies, best practices, and industry trends to stay ahead.",
  },
];

export default function Education() {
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
              Education & <span className="text-gradient">Journey</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              My academic background and self-learning journey in software development
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education */}
            <div className="space-y-6">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-2xl font-bold font-display flex items-center gap-3"
              >
                <FiBook className="text-primary" />
                Education
              </motion.h2>

              {educationData.map((edu, index) => (
                <motion.div
                  key={edu.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="glass rounded-2xl p-6 space-y-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <edu.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold">{edu.title}</h3>
                      <p className="text-primary font-medium">{edu.subtitle}</p>
                      <p className="text-sm text-muted-foreground">{edu.period}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {edu.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Achievements */}
            <div className="space-y-6">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-2xl font-bold font-display flex items-center gap-3"
              >
                <FiAward className="text-primary" />
                Highlights
              </motion.h2>

              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="glass rounded-xl p-5 group hover:bg-primary/5 transition-colors duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                        <achievement.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold mb-1">{achievement.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
      </div>
    </PageTransition>
  );
}
