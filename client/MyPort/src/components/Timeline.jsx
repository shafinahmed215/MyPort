import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GraduationCap, FlaskConical, Code2, Calendar } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { timelineData } from "../data/content";

const typeIcons = {
  education: GraduationCap,
  research: FlaskConical,
  project: Code2,
};

const typeColors = {
  education: "primary",
  research: "secondary",
  project: "success",
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15 },
  }),
};

export default function Timeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 50%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <SectionWrapper id="timeline">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <Calendar size={28} className="text-primary" />
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary">
            Experience & Education
          </h2>
        </div>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-12" />
      </motion.div>

      <div ref={containerRef} className="relative">
        {/* Animated vertical line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2">
          <motion.div
            className="w-full bg-gradient-to-b from-primary to-secondary rounded-full origin-top"
            style={{ height: lineHeight }}
          />
        </div>

        <div className="space-y-12">
          {timelineData.map((item, i) => {
            const Icon = typeIcons[item.type] || Code2;
            const color = typeColors[item.type] || "primary";

            return (
              <motion.div
                key={item.id}
                custom={i}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content card */}
                <div
                  className={`ml-16 md:ml-0 md:w-[calc(50%-32px)] ${
                    i % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"
                  }`}
                >
                  <motion.div
                    whileHover={{ y: -4, transition: { duration: 0.25 } }}
                    className="bg-surface rounded-xl border border-border p-5 shadow-card hover:shadow-card-hover transition-shadow"
                  >
                    <span className={`inline-block text-xs font-mono font-semibold text-${color} bg-${color}/10 px-3 py-1 rounded-full mb-3`}>
                      {item.year}
                    </span>
                    <h3 className="font-heading font-semibold text-lg text-text-primary mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-primary mb-2">
                      {item.subtitle}
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                </div>

                {/* Dot on the line */}
                <div className="absolute left-6 md:left-1/2 top-5 md:top-6 -translate-x-1/2 z-10">
                  <div className={`timeline-dot-active w-12 h-12 rounded-full bg-surface border-2 border-${color} shadow-md flex items-center justify-center`}>
                    <Icon size={18} className={`text-${color}`} />
                  </div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-[calc(50%-32px)]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
