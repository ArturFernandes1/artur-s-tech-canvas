import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Code2, Wifi } from "lucide-react";

export function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const cards = [
    {
      icon: <Code2 size={24} />,
      title: "Frontend Developer",
      desc: "Experiência sólida com Angular e React, criando interfaces responsivas e de alta performance.",
    },
    {
      icon: <Wifi size={24} />,
      title: "Suporte Técnico N1",
      desc: "Experiência em redes, troubleshooting e resolução de problemas técnicos com agilidade.",
    },
    {
      icon: <GraduationCap size={24} />,
      title: "Formação Acadêmica",
      desc: "Tecnólogo em Telemática pelo IFPB — sólida base em redes, sistemas e desenvolvimento.",
    },
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div ref={ref} className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-mono text-neon tracking-wider uppercase">Sobre mim</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold">
            Quem é <span className="text-gradient">Artur Dantas</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            Desenvolvedor Front-end apaixonado por tecnologia, com experiência em Angular,
            otimização de performance, integração com APIs REST e criação de interfaces
            modernas e responsivas. Formado em Telemática pelo IFPB, com bagagem adicional
            em suporte técnico N1 com foco em redes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
              className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:glow-primary"
            >
              <div className="mb-4 inline-flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                {card.icon}
              </div>
              <h3 className="text-lg font-semibold text-card-foreground">{card.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
