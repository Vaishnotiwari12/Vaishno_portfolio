import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { PageTransition } from "@/components/PageTransition";

const projects = [
  {
    title: "Full Stack Authentication System",
    description: "Full-stack authentication system with JWT tokens, password hashing, and protected routes.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com",
    demo: "https://demo.com",
    category: "Full-stack",
  },
  {
    title: "Blog Platform",
    description: "Modern blog platform with Appwrite backend, featuring CRUD operations and user management.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=500&fit=crop",
    tech: ["React", "Appwrite", "Tailwind CSS", "React Router"],
    github: "https://github.com",
    demo: "https://demo.com",
    category: "Full-stack",
  },
  {
    title: "Currency Converter",
    description: "Real-time currency converter using React and external API integration.",
    image: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=800&h=500&fit=crop",
    tech: ["React", "API Integration", "Tailwind CSS"],
    github: "https://github.com",
    demo: "https://demo.com",
    category: "Frontend",
  },
  {
    title: "JavaScript Mini Projects",
    description: "Collection of interactive JavaScript projects showcasing DOM manipulation and modern JS.",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=500&fit=crop",
    tech: ["JavaScript", "HTML", "CSS", "DOM"],
    github: "https://github.com",
    demo: "https://demo.com",
    category: "Frontend",
  },
];

export default function Projects() {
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
            <p className="text-primary font-medium mb-2 tracking-wider uppercase text-sm">
              Portfolio Showcase
            </p>
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A collection of my recent work across various technologies and domains
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group glass rounded-2xl overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold font-display group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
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

                  {/* Links */}
                  <div className="flex items-center gap-4 pt-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      <FiGithub className="w-4 h-4" />
                      Code
                    </a>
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
            ))}
          </div>
        </div>
      </section>

      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
      </div>
    </PageTransition>
  );
}
