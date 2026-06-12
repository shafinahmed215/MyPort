import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Eye, EyeOff, Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import SectionWrapper from "./SectionWrapper";
import { contactData } from "../data/content";

const iconMap = {
  Mail,
  Linkedin: LinkedinIcon,
  Github: GithubIcon,
  Phone,
};

const linkVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.1 },
  }),
};

export default function Contact() {
  const [showPhone, setShowPhone] = useState(false);

  return (
    <SectionWrapper id="contact" className="pb-8">
      <div className="text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-primary mb-4">
            {contactData.heading}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-6" />
          <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-12">
            {contactData.subtext}
          </p>
        </motion.div>

        {/* Contact links */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {contactData.links.map((link, i) => {
            const Icon = iconMap[link.icon] || Mail;
            const isPhone = link.platform === "Phone";

            if (isPhone) {
              return (
                <motion.div
                  key={link.platform}
                  custom={i}
                  variants={linkVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex items-center gap-2"
                >
                  <motion.a
                    href={showPhone ? link.url : "#"}
                    onClick={(e) => {
                      if (!showPhone) {
                        e.preventDefault();
                        setShowPhone(true);
                      }
                    }}
                    whileHover={{ y: -3 }}
                    className="inline-flex items-center gap-3 px-5 py-3 bg-surface border border-border rounded-xl shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300"
                  >
                    <Icon size={18} className="text-primary" />
                    <span className="text-sm font-medium text-text-primary">
                      {showPhone ? link.label : "Show Phone"}
                    </span>
                    {showPhone ? (
                      <EyeOff
                        size={14}
                        className="text-text-secondary cursor-pointer"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowPhone(false);
                        }}
                      />
                    ) : (
                      <Eye size={14} className="text-text-secondary" />
                    )}
                  </motion.a>
                </motion.div>
              );
            }

            return (
              <motion.a
                key={link.platform}
                href={link.url}
                target={link.platform !== "Email" ? "_blank" : undefined}
                rel="noreferrer"
                custom={i}
                variants={linkVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -3 }}
                className="inline-flex items-center gap-3 px-5 py-3 bg-surface border border-border rounded-xl shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300"
              >
                <Icon size={18} className="text-primary" />
                <span className="text-sm font-medium text-text-primary">
                  {link.label}
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="border-t border-border pt-8 text-center"
      >
        <p className="text-sm text-text-secondary flex items-center justify-center gap-1.5">
          {contactData.footer.replace("©", "").trim().split(". ").map((part, i, arr) => (
            <span key={i}>
              {i === 0 && "© "}
              {part}
              {i < arr.length - 1 && ". "}
            </span>
          ))}
        </p>
        <p className="text-xs text-text-secondary/50 mt-2 flex items-center justify-center gap-1">
          Made with <Heart size={12} className="text-red-400" /> in Bangladesh
        </p>
      </motion.footer>
    </SectionWrapper>
  );
}
