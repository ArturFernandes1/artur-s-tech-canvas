import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Database,
  Cloud,
  Server,
  Wrench,
  Atom,
  Braces,
  Cpu,
  GitBranch,
  Box,
} from "lucide-react";

const primaryColor = "#5D70EF";

const categories = [
  {
    title: "Backend",
    icon: <Server size={18} />,
    items: [
      { name: "Node.js", icon: <Braces size={14} /> },
      { name: "Python", icon: <Cpu size={14} /> },
    ],
  },
  {
    title: "Frontend",
    icon: <Code2 size={18} />,
    items: [
      { name: "Angular", icon: <Braces size={14} /> },
      { name: "React", icon: <Atom size={14} /> },
      { name: "Javascript", icon: <Braces size={14} /> },
      { name: "TypeScript", icon: <Braces size={14} /> },
    ],
  },
  {
    title: "Banco de Dados",
    icon: <Database size={18} />,
    items: [
      { name: "SQL", icon: <Database size={14} /> },
      { name: "PostgreSQL", icon: <Database size={14} /> },
      { name: "MongoDB", icon: <Database size={14} /> },
    ],
  },
  {
    title: "Cloud",
    icon: <Cloud size={18} />,
    items: [
      { name: "AWS Lambda", icon: <Cloud size={14} /> },
      { name: "API Gateway", icon: <Cloud size={14} /> },
    ],
  },
  {
    title: "Outros",
    icon: <Wrench size={18} />,
    items: [
      { name: "Metodologias Ágeis", icon: <GitBranch size={14} /> },
      { name: "Automação", icon: <Wrench size={14} /> },
      { name: "Figma", icon: <Code2 size={14} /> },
      { name: "Git", icon: <GitBranch size={14} /> },
      { name: "Docker", icon: <Box size={14} /> },
    ],
  },
];

export function TechSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tech" className="py-24 px-6 bg-black">
      <div ref={ref} className="mx-auto max-w-7xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span
            className="text-sm font-mono uppercase tracking-wider"
            style={{ color: primaryColor }}
          >
            Stack
          </span>

          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
            Tecnologias &{" "}
            <span style={{ color: primaryColor }}>Habilidades</span>
          </h2>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * ci }}
              className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all hover:shadow-lg"
              style={{
                boxShadow: "0 0 0 transparent",
              }}
            >
              {/* TITLE */}
              <div
                className="flex items-center gap-2 mb-4"
                style={{ color: primaryColor }}
              >
                {cat.icon}
                <h3 className="text-lg font-semibold">{cat.title}</h3>
              </div>

              {/* LIST */}
              <ul className="space-y-3">
                {cat.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-2 text-sm text-gray-300"
                  >
                    <span style={{ color: primaryColor }}>
                      {item.icon}
                    </span>
                    {item.name}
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