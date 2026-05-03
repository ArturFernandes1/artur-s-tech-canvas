import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Server, Code2, Database, Cloud, Wrench } from "lucide-react";

const categories = [
  {
    title: "Backend",
    icon: <Server size={18} />,
    items: ["Node.js", "Python"],
  },
  {
    title: "Frontend",
    icon: <Code2 size={18} />,
    items: ["Angular", "React", "Javascript", "TypeScript"],
  },
  {
    title: "Banco de Dados",
    icon: <Database size={18} />,
    items: ["SQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Cloud",
    icon: <Cloud size={18} />,
    items: ["AWS Lambda", "API Gateway"],
  },
  {
    title: "Outros",
    icon: <Wrench size={18} />,
    items: ["Metodologias Ágeis", "Automação", "Figma", "Git", "Docker"],
  },
];

export function TechSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tech" className="py-24 px-6 bg-surface">
      <div ref={ref} className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-mono text-primary tracking-wider uppercase">Stack</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold">
            Tecnologias & <span className="text-gradient">Habilidades</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.08 * ci }}
              className="rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40"
            >
              <div className="flex items-center gap-2 text-primary font-semibold mb-5">
                {cat.icon}
                <span>{cat.title}</span>
              </div>
              <ul className="space-y-3">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-primary/70 text-xs">◆</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
