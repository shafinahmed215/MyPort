import { motion } from "framer-motion";
import { FolderOpen, ExternalLink } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import SectionWrapper from "./SectionWrapper";
import { projectsData } from "../data/content";

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15 },
  }),
};

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <FolderOpen size={28} className="text-primary" />
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary">
            Projects
          </h2>
        </div>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-12" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {projectsData.map((project, i) => (
          <motion.div
            key={project.id}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="group bg-surface rounded-2xl border border-border p-6 md:p-8 shadow-card hover:shadow-card-hover transition-shadow duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                <FolderOpen size={20} className="text-primary" />
              </div>
              <div className="flex items-center gap-3">
                {project.github && project.github !== "#" && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-text-secondary hover:text-primary transition-colors"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <GithubIcon size={20} />
                  </a>
                )}
                {project.demo && project.demo !== "#" && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-text-secondary hover:text-primary transition-colors"
                    aria-label={`${project.title} live demo`}
                  >
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>
            </div>

            <h3 className="font-heading font-semibold text-xl text-text-primary mb-3 group-hover:text-primary transition-colors">
              {project.title}
            </h3>

            <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-5">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="skill-tag text-xs font-mono font-medium text-text-secondary bg-background border border-border px-3 py-1 rounded-full cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
