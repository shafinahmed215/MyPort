import { motion } from "framer-motion";
import { BrainCircuit, Code2, Wrench, Sparkles } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { skillsData } from "../data/content";

const iconMap = {
  BrainCircuit,
  Code2,
  Wrench,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Sparkles size={28} className="text-primary" />
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary">
            Skills & Tools
          </h2>
        </div>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-12" />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {skillsData.map((group, groupIdx) => {
          const Icon = iconMap[group.icon] || Wrench;

          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
              className="bg-surface rounded-2xl border border-border p-6 shadow-card"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon size={20} className="text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-base text-text-primary">
                  {group.category}
                </h3>
              </div>

              <motion.div
                className="flex flex-wrap gap-2"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {group.tags.map((tag) => (
                  <motion.span
                    key={tag}
                    variants={tagVariants}
                    className="skill-tag text-xs font-mono font-medium text-text-secondary bg-background border border-border px-3.5 py-1.5 rounded-full cursor-default"
                  >
                    {tag}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
