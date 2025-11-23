"use client";

import { useTranslation } from "@/app/i18n/client";
import { motion } from "framer-motion";

export default function Skills({ lng }: { lng: string }) {
  const { t } = useTranslation(lng);
  const skills = t('skills.items', { returnObjects: true }) as string[];

  return (
    <section id="skills" className="py-20">
      <div className="container px-4 mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold mb-12"
        >
          {t('skills.title')}
        </motion.h2>
        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {Array.isArray(skills) && skills.map((skill, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="px-6 py-3 rounded-full bg-secondary text-secondary-foreground font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
