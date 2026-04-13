import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Tech {
  name: string;
  icon: string;
}

const categories: { title: string; items: Tech[] }[] = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: "⚛️" },
      { name: "Angular", icon: "🅰️" },
      { name: "TypeScript", icon: "🔷" },
      { name: "JavaScript", icon: "🟨" },
      { name: "HTML", icon: "🌐" },
      { name: "CSS", icon: "🎨" },
      { name: "Tailwind", icon: "💨" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: "🟢" },
      { name: "APIs REST", icon: "🔌" },
      { name: "Jest", icon: "🧪" },
    ],
  },
  {
    title: "Banco de Dados",
    items: [
      { name: "MySQL", icon: "🐬" },
      { name: "PostgreSQL", icon: "🐘" },
    ],
  },
  {
    title: "Ferramentas & Cloud",
    items: [
      { name: "AWS", icon: "☁️" },
      { name: "Azure", icon: "🔵" },
      { name: "UX/UI", icon: "✏️" },
    ],
  },
];

export function TechSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tech" className="py-24 px-6 bg-surface">
      <div ref={ref} className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-mono text-neon tracking-wider uppercase">Stack</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold">
            Tecnologias & <span className="text-gradient">Habilidades</span>
          </h2>
        </motion.div>

        <div className="space-y-12">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * ci }}
            >
              <h3 className="text-sm font-mono text-muted-foreground mb-4 tracking-wider uppercase">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {cat.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="group flex items-center gap-2.5 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-card-foreground transition-all duration-200 hover:border-primary/40 hover:scale-105 cursor-default"
                  >
                    <span className="text-lg">{tech.icon}</span>
                    {tech.name}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
