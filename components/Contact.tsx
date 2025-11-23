"use client";

import { Mail, Github, Linkedin } from "lucide-react";
import { useTranslation } from "@/app/i18n/client";
import { motion } from "framer-motion";

export default function Contact({ lng }: { lng: string }) {
  const { t } = useTranslation(lng);

  return (
    <section id="contact" className="py-20 bg-secondary/30">
      <div className="container px-4 mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold mb-8"
        >
          {t('contact.title')}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-muted-foreground max-w-xl mx-auto mb-12"
        >
          {t('contact.desc')}
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex justify-center gap-6"
        >
          <a href="mailto:erbolat.j.2004@gmail.com" className="p-3 rounded-full bg-background border hover:border-primary hover:text-primary transition-colors">
            <Mail className="w-6 h-6" />
            <span className="sr-only">Email</span>
          </a>
          <a href="https://github.com/Yerbo71" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-background border hover:border-primary hover:text-primary transition-colors">
            <Github className="w-6 h-6" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/yerbolat-zhunisov-403595272/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-background border hover:border-primary hover:text-primary transition-colors">
            <Linkedin className="w-6 h-6" />
            <span className="sr-only">LinkedIn</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
