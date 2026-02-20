import { motion } from "framer-motion";
import { useMemo } from "react";

const WEEKS = 26;
const DAYS = 7;
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

function generateContributions() {
  const data: number[][] = [];
  for (let w = 0; w < WEEKS; w++) {
    const week: number[] = [];
    for (let d = 0; d < DAYS; d++) {
      // Create realistic-looking patterns with streaks
      const base = Math.random();
      const streak = Math.sin((w + d) * 0.3) * 0.3 + 0.5;
      const val = base * streak;
      if (val < 0.15) week.push(0);
      else if (val < 0.35) week.push(1);
      else if (val < 0.55) week.push(2);
      else if (val < 0.75) week.push(3);
      else week.push(4);
    }
    data.push(week);
  }
  return data;
}

const levelColors = [
  "bg-muted/40",
  "bg-primary/20",
  "bg-primary/40",
  "bg-primary/65",
  "bg-primary",
];

export function ContributionHeatmap() {
  const contributions = useMemo(() => generateContributions(), []);
  const totalContributions = useMemo(
    () => contributions.flat().reduce((sum, v) => sum + v, 0),
    [contributions]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6 md:p-8"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold font-display">Coding Activity</h3>
          <p className="text-sm text-muted-foreground mt-1">
            {totalContributions} contributions in the last 6 months
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>Less</span>
          {levelColors.map((color, i) => (
            <div key={i} className={`w-3 h-3 rounded-sm ${color}`} />
          ))}
          <span>More</span>
        </div>
      </div>

      <div className="flex gap-[3px] overflow-x-auto pb-2">
        {/* Day labels */}
        <div className="flex flex-col gap-[3px] mr-2">
          {DAY_LABELS.map((label, i) => (
            <div key={i} className="h-[13px] text-[10px] text-muted-foreground leading-[13px]">
              {label}
            </div>
          ))}
        </div>
        {/* Grid */}
        {contributions.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((level, di) => (
              <motion.div
                key={`${wi}-${di}`}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: wi * 0.02 + di * 0.01 }}
                className={`w-[13px] h-[13px] rounded-sm ${levelColors[level]} transition-colors hover:ring-1 hover:ring-primary/50`}
                title={`${level} contributions`}
              />
            ))}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
