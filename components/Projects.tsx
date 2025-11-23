"use client";

import { useTranslation } from "@/app/i18n/client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Projects({ lng }: { lng: string }) {
  const { t } = useTranslation(lng);

  const projects = [
    {
      id: 1,
      title: t('projects.title1'),
      description: t('projects.desc1'),
      tags: ["React", "TypeScript", "REST", "FSD", "Performance"],
      imageUrl: "/projects/crm-logistics.png",
    },
    {
      id: 2,
      title: t('projects.title2'),
      description: t('projects.desc2'),
      tags:  ["Next.js", "React", "SSR", "TypeScript"],
      imageUrl: "/projects/industry-system.png",
    },
    {
      id: 3,
      title: t('projects.title3'),
      description: t('projects.desc3'),
      tags:  ["React", "Next.js", "GraphQL", "TailwindCSS"],
      imageUrl: "/projects/logistic-connect.png",
    },
    {
      id: 4,
      title: t('projects.title4'),
      description: t('projects.desc4'),
      tags: ["React", "i18n", "REST", "UI/UX"],
      imageUrl: "/projects/munaisat.png",
    },
  ];


  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container px-4 mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold mb-12 text-center"
        >
          {t("projects.title")}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {Array.isArray(projects) &&
            projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="group rounded-lg overflow-hidden border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md"
              >
                <div className="aspect-video relative bg-muted">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover opacity-75 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center justify-center rounded-full border px-2.5 py-2 text-xs font-semibold
                          bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
