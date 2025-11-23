"use client";

import { useTranslation } from "@/app/i18n/client";
import { motion } from "framer-motion";

export default function Experience({ lng }: { lng: string }) {
  const { t } = useTranslation(lng);

  const experiences = [
    {
      id: 1,
      role: t('experience.role1'),
      company: t('experience.company1'),
      period: t('experience.period1'),
      description: t('experience.desc1'),
    },
    {
      id: 2,
      role: t('experience.role2'),
      company: t('experience.company2'),
      period: t('experience.period2'),
      description: t('experience.desc2'),
    },
    {
      id: 3,
      role: t('experience.role3'),
      company: t('experience.company3'),
      period: t('experience.period3'),
      description: t('experience.desc3'),
    },
    {
      id: 4,
      role: t('experience.role4'),
      company: t('experience.company4'),
      period: t('experience.period4'),
      description: t('experience.desc4'),
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container px-4 mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold mb-12 text-center"
        >
          {t('experience.title')}
        </motion.h2>
        <div className="max-w-3xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pl-8 border-l-2 border-muted"
            >
              <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-primary" />
              <h3 className="text-xl font-semibold">{exp.role}</h3>
              <p className="text-primary mb-2">{exp.company} | {exp.period}</p>
              <p className="text-muted-foreground">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
