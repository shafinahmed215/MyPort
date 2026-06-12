import { motion } from "framer-motion";
import { CircleDot } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { aboutData } from "../data/content";

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="grid md:grid-cols-5 gap-12 items-start">
        {/* Text column — takes 3/5 */}
        <div className="md:col-span-3 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-2">
              About Me
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-8" />
          </motion.div>

          {aboutData.bio.map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
              className="text-text-secondary leading-relaxed text-base md:text-lg"
            >
              {paragraph}
            </motion.p>
          ))}

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="inline-flex items-center gap-2.5 mt-4 px-5 py-2.5 bg-success/10 border border-success/20 rounded-full"
          >
            <CircleDot size={14} className="text-success animate-pulse" />
            <span className="text-sm font-medium text-success">
              {aboutData.statusBadge}
            </span>
          </motion.div>
        </div>

        {/* Illustration column — takes 2/5 */}
        <motion.div
          className="md:col-span-2 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            {/* Abstract tech decoration */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-border rotate-6" />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary/5 to-secondary/5 border border-border -rotate-3" />
            <div className="absolute inset-4 rounded-2xl bg-surface shadow-card flex items-center justify-center">
              <div className="text-center">
                <div className="font-heading font-bold text-5xl md:text-6xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  SA
                </div>
                <div className="mt-2 text-xs font-mono text-text-secondary tracking-widest uppercase">
                  CSE · Data Science
                </div>
                <div className="mt-4 flex gap-1.5 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-primary/60"
                      animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
