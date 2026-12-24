import { motion } from "framer-motion";
import { Calendar, GraduationCap, Languages } from "lucide-react";

const education = {
  course: "Desenvolvimento de Software Multiplataforma",
  school: "Fatec Zona Leste",
  period: "2º semestre de 2023 – 1º semestre de 2026",
};

const languages = ["Português (Nativo)", "Inglês (Intermediário – B2)"];

const cardClass =
  "rounded-xl bg-card border border-border p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300";

const EducationSection = () => (
  <section id="formacao" className="py-16">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-3 mb-12"
      >
        <GraduationCap className="w-7 h-7 text-primary" />
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
          Formação e Idiomas
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="grid gap-6 md:grid-cols-3"
      >
        <div className={`${cardClass} md:col-span-2`}>
          <h3 className="font-display text-xl font-semibold text-foreground mb-2">
            {education.course}
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="font-body text-sm font-medium text-primary">{education.school}</span>
            <span className="flex items-center gap-1.5 text-xs font-body text-muted-foreground">
              <Calendar className="w-3.5 h-3.5" />
              {education.period}
            </span>
          </div>
        </div>

        <div className={cardClass}>
          <div className="flex items-center gap-2 mb-3">
            <Languages className="w-5 h-5 text-primary" />
            <h3 className="font-display text-xl font-semibold text-foreground">Idiomas</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {languages.map((language) => (
              <span
                key={language}
                className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium font-body"
              >
                {language}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default EducationSection;
