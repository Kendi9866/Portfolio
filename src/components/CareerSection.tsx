import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  metrics: { value: string; label: string }[];
  highlights: { title: string; text: string }[];
  tags: string[];
};

const experiences: Experience[] = [
  {
    company: "Omni&Co",
    role: "Analista de Sistemas Júnior",
    period: "Jul 2026 – Presente",
    location: "São Paulo, SP",
    summary:
      "Desenvolvo e mantenho microsserviços em Java e Spring Boot para um banco de médio porte focado em crédito, além de sistemas legados em Oracle.",
    metrics: [
      { value: "80%", label: "dos 20+ serviços Spring padronizados" },
      { value: "+100", label: "issues do SonarCloud corrigidas" },
      { value: "100%", label: "de cobertura nos testes das minhas aplicações" },
    ],
    highlights: [
      {
        title: "Arquitetura",
        text: "Atualizei Parent POMs e starters dos serviços Spring para seguir as diretrizes da arquitetura corporativa.",
      },
      {
        title: "Segurança",
        text: "Implementei autenticação e autorização com OAuth 2.0 nas aplicações Spring.",
      },
      {
        title: "Mensageria",
        text: "Configurei filas RabbitMQ com DLQs, para que mensagens com falha não se percam.",
      },
      {
        title: "Agentes de IA",
        text: "Criei agentes autônomos que trabalham em conjunto: um implementa tarefas em Java/Spring e outro valida boas práticas e builds.",
      },
      {
        title: "Legado",
        text: "Mantenho mais de 10 módulos em Oracle PL/SQL e Oracle Forms.",
      },
    ],
    tags: ["Java", "Spring Boot", "Angular", "OAuth 2.0", "RabbitMQ", "AWS", "Oracle PL/SQL", "JUnit", "Mockito"],
  },
  {
    company: "Omni&Co",
    role: "Estagiário de Desenvolvimento de Software",
    period: "Ago 2024 – Jul 2026",
    location: "São Paulo, SP",
    summary:
      "Desenvolvi sistemas tributários para atender à Receita Federal e ao Banco Central. Fui efetivado ao fim do estágio.",
    metrics: [
      { value: "~10 h", label: "de trabalho manual a menos por mês" },
      { value: "+10", label: "serviços e endpoints REST criados" },
      { value: "~10", label: "relatórios IFRS 9 por mês" },
    ],
    highlights: [
      {
        title: "Automação fiscal",
        text: "Automatizei a geração dos arquivos da DCTFWeb (MIT/REINF) para a Receita Federal.",
      },
      {
        title: "Relatórios IFRS 9",
        text: "Construí de ponta a ponta, em Spring Boot e Angular, o sistema que gera relatórios para conferência e auditoria.",
      },
      {
        title: "Reforma Tributária",
        text: "Levantei regras e adaptei tabelas e mapeamentos em Oracle PL/SQL.",
      },
    ],
    tags: ["Java", "Spring Boot", "Angular", "APIs REST", "Oracle PL/SQL"],
  },
];

const CareerSection = () => {
  return (
    <section id="carreira" className="py-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-12"
        >
          <Briefcase className="w-7 h-7 text-primary" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Experiência Profissional
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1.5 md:left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-8 md:pl-20"
              >
                <div className="absolute left-0 md:left-[26px] top-1.5 w-3 h-3 rounded-full bg-primary ring-4 ring-background" />

                <div className="rounded-xl bg-card border border-border p-4 md:p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-2">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs font-body text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-body text-sm font-medium text-primary">
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-body text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>

                  <p className="font-body text-sm md:text-base text-foreground/80 leading-relaxed">
                    {exp.summary}
                  </p>

                  <dl className="grid grid-cols-3 gap-3 md:gap-4 my-4 md:my-6 py-4 md:py-5 border-y border-border">
                    {exp.metrics.map((metric) => (
                      <div key={metric.label} className="flex flex-col-reverse justify-end gap-1">
                        <dt className="font-body text-[11px] md:text-xs text-muted-foreground leading-snug">
                          {metric.label}
                        </dt>
                        <dd className="font-display text-xl md:text-3xl font-bold text-primary">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="space-y-2 md:space-y-3">
                    {exp.highlights.map((item) => (
                      <li
                        key={item.title}
                        className="md:grid md:gap-x-4 md:grid-cols-[10rem_1fr] font-body text-sm leading-relaxed"
                      >
                        <span className="font-semibold text-foreground">
                          {item.title}
                          <span className="md:hidden">: </span>
                        </span>
                        <span className="text-muted-foreground">{item.text}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 md:gap-2 mt-4 md:mt-6">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium font-body"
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
      </div>
    </section>
  );
};

export default CareerSection;