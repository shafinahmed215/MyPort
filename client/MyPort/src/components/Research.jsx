import { motion } from "framer-motion";
import { FlaskConical, Leaf } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { researchData } from "../data/content";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15 },
  }),
};

export default function Research() {
  return (
    <SectionWrapper id="research">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <FlaskConical size={28} className="text-primary" />
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary">
            Research & Publications
          </h2>
        </div>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-12" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {researchData.map((item, i) => (
          <motion.div
            key={item.id}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="group bg-surface rounded-2xl border border-border p-6 md:p-8 shadow-card hover:shadow-card-hover transition-shadow duration-300"
          >
            {/* Status tag */}
            <div className="flex items-center gap-2 mb-4">
              <Leaf size={16} className="text-secondary" />
              <span className="text-xs font-mono font-medium text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                {item.tag}
              </span>
            </div>

            <h3 className="font-heading font-semibold text-xl text-text-primary mb-3 group-hover:text-primary transition-colors">
              {item.title}
            </h3>

            {/* Plants list */}
            <div className="flex flex-wrap gap-2 mb-4">
              {item.plants.map((plant) => (
                <span
                  key={plant}
                  className="text-xs text-text-secondary bg-background px-2.5 py-1 rounded-md border border-border italic"
                >
                  {plant}
                </span>
              ))}
            </div>

            <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-5">
              {item.description}
            </p>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {item.techStack.map((tech) => (
                <span
                  key={tech}
                  className="skill-tag text-xs font-mono font-medium text-primary bg-primary/8 border border-primary/15 px-3 py-1 rounded-full cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Progress bar */}
            {item.status === "in-progress" && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-text-secondary">
                  <span>Progress</span>
                  <span className="font-mono">{item.progress}%</span>
                </div>
                <div className="h-2 bg-border/50 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                  />
                </div>
              </div>
            )}
          </motion.div>
        ))}

        {/* Placeholder card for future publications */}
        <motion.div
          variants={cardVariants}
          custom={researchData.length}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-surface/50 rounded-2xl border-2 border-dashed border-border p-6 md:p-8 flex items-center justify-center min-h-[200px]"
        >
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <FlaskConical size={20} className="text-primary" />
            </div>
            <p className="font-heading font-medium text-text-secondary">
              More Coming Soon
            </p>
            <p className="text-xs text-text-secondary/70 mt-1">
              Additional papers & publications
            </p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
