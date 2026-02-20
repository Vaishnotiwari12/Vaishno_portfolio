import { motion } from "framer-motion";

export function JourneyTimeline() {
  return (
    <section className="px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            My <span className="text-gradient">GitHub Activity</span>
          </h2>
        </motion.div>

        {/* GitHub Snake Contribution Graph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="glass rounded-2xl p-8 md:p-10 flex items-center justify-center overflow-hidden min-h-[200px] md:min-h-[260px]">
            <img
              src="https://raw.githubusercontent.com/Vaishnotiwari12/Vaishnotiwari12/output/github-snake-dark.svg"
              alt="GitHub Contribution Snake Animation"
              className="w-full"
              loading="lazy"
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                if (img.src.includes("github-snake-dark")) {
                  img.src = "https://raw.githubusercontent.com/Vaishnotiwari12/Vaishnotiwari12/output/github-contribution-grid-snake-dark.svg";
                } else if (img.src.includes("grid-snake-dark")) {
                  img.src = "https://raw.githubusercontent.com/Vaishnotiwari12/Vaishnotiwari12/output/github-contribution-grid-snake.svg";
                } else {
                  img.src = "https://ghchart.rshah.org/00d4ff/Vaishnotiwari12";
                }
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
