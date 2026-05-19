import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Folder, Github } from "lucide-react";

const projects = [
  {
    name: "netflix-clone",
    description: "Streaming • Réplica da Netflix com catálogo dinâmico e autenticação",
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    name: "stock-control",
    description: "Gestão • Sistema de controle de estoque com relatórios em tempo real",
    stack: ["Angular", "Node.js", "MySQL"],
  },
  {
    name: "task-flow",
    description: "Produtividade • Gerenciador de tarefas estilo Kanban com drag & drop",
    stack: ["React", "TypeScript", "MongoDB"],
  },
  {
    name: "weather-dash",
    description: "Dashboard • Painel meteorológico com geolocalização e previsão de 7 dias",
    stack: ["Next.js", "Tailwind", "OpenWeather API"],
  },
];

export function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 px-6">
      <div ref={ref} className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-mono text-neon tracking-wider uppercase">Portfólio</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold">
            Meus <span className="text-gradient">Projetos</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Folder size={22} />
                </div>
                <Github size={18} className="text-muted-foreground/50" />
              </div>
              <h3 className="text-lg font-bold text-card-foreground font-mono">{p.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
