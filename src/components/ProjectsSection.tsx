import { useRef } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { Code2, GraduationCap, ChevronLeft, ChevronRight } from "lucide-react";
import libras from "../assets/libras/libras.png"
import krustyImg from "../assets/krusty-burguer/index.png"
import goPlannerImg from "../assets/go-planner-web/index.png"
import leilaoImg from "../assets/leilao-facil/buscador.png"
import goPlannerMobileImg from "../assets/go-planner-mobile/home.png"
import projetoReserva from "../assets/projeto-reserva/arquitetura_api_reservas_ingressos.png"

const ProjectCarousel = ({ projects, compact = false }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" 
        ? scrollLeft - clientWidth 
        : scrollLeft + clientWidth;
      
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="relative group">
      <button
        onClick={() => scroll("left")}
        className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border border-border p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hidden md:block"
        aria-label="Anterior"
      >
        <ChevronLeft className="w-6 h-6 text-primary" />
      </button>
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory py-4 px-2"
      >
        {projects.map((project, i) => (
          <div key={project.title} className="flex w-[300px] md:w-[350px] lg:w-[400px] shrink-0 snap-start">
            <ProjectCard {...project} index={i} compact={compact} />
          </div>
        ))}
      </div>

      <button
        onClick={() => scroll("right")}
        className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border border-border p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hidden md:block"
        aria-label="Próximo"
      >
        <ChevronRight className="w-6 h-6 text-primary" />
      </button>
    </div>
  );
};

const personalProjects = [
  {
    title: "API de Reservas de Ingressos",
    role: "Backend Developer",
    description:
      "API para reserva de ingressos sob alta concorrência, usando decremento atômico no Redis para evitar overbooking e RabbitMQ para processar as reservas de forma assíncrona.",
    tags: ["Java 17", "Spring Boot 3", "Redis", "RabbitMQ", "PostgreSQL", "Docker"],
    imageUrl: projetoReserva,
    links: ["https://github.com/Kendi9866/projeto-reserva"],
  },
  {
    title: "API de Clima na AWS",
    role: "Backend Developer",
    description:
      "API REST que consulta o clima atual pela OpenWeather a partir de latitude e longitude, com deploy em uma instância EC2 rodando como serviço systemd.",
    tags: ["Java 21", "Spring Boot", "RestClient", "AWS EC2"],
    imageUrl: null,
    links: ["https://github.com/Kendi9866/teste-RestClient"],
  },
];

const collegeProjects = [
  {
    title: "Site para cursos de libras",
    role: "Desenvolvedor Frontend",
    description: "Site para cursos de libras com foco em ser apenas uma landing page.",
    tags: ["React", "NodeJS"],
    imageUrl: libras,
    links: ["https://github.com/Kendi9866/PROJETO_PI"]
  },
  {
    title: "Krusty Burguer",
    role: "Fullstack Developer",
    description: "Sistema de hamburgueria onde você pode fazer pedidos pelo proprio site.",
    tags: ["Handlebars", "NodeJS", "PostgreSQL"],
    imageUrl: krustyImg,
    links: ["https://github.com/Kendi9866/Krusty-Burger-2sem"]
  },
  {
    title: "Go.Planner",
    role: "DBA e Backend Developer",
    description: "Planejador de viagens onde é possível chamar seus convidados dentro do site.",
    tags: ["React", "NodeJS", "MongoDB"],
    imageUrl: goPlannerImg,
    links: ["https://github.com/Kendi9866/go-planner-3sem"]
  },
  {
    title: "Site arrematador de leilões",
    role: "DBA e Backend Developer",
    description: "Arrematador de leilões centralizando dados dos grandes bancos em apenas um site.",
    tags: ["Next.js", "Python", "MongoDB"],
    imageUrl: leilaoImg,
    links: ["https://github.com/Kendi9866/PI-Motor-de-Busca-4-sem"]
  },
  {
    title: "Go.Planner APP",
    role: "DBA e Backend Developer",
    description: "Planejador de viagens onde é possível chamar seus convidados para a versão mobile!",
    tags: ["React Native", "Spring Boot 3", "MongoDB"],
    imageUrl: goPlannerMobileImg,
    links: ["https://github.com/Bonde-do-tigrinho/Go-Planner-Java"]
  },
];

const SectionTitle = ({ icon: Icon, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="flex items-center gap-3 mb-12"
  >
    <Icon className="w-7 h-7 text-primary" />
    <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
      {children}
    </h2>
  </motion.div>
);

export const PersonalProjects = () => (
  <section id="projetos" className="py-16">
    <div className="container px-6">
      <SectionTitle icon={Code2}>Projetos Pessoais</SectionTitle>
      <ProjectCarousel projects={personalProjects} compact />
    </div>
  </section>
);

export const CollegeProjects = () => (
  <section id="projetos-faculdade" className="py-16">
    <div className="container px-6">
      <SectionTitle icon={GraduationCap}>Projetos da Faculdade</SectionTitle>
      <ProjectCarousel projects={collegeProjects} />
    </div>
  </section>
);
