import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Code2, Wifi } from "lucide-react";
import arturProfile from "@/assets/artur-profile.jpeg";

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
      <div ref={ref} className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex flex-col md:flex-row items-stretch gap-0">
            {/* Text left - 50% */}
            <div className="flex-1 flex flex-col justify-center text-center md:text-left p-8 md:p-12">
              <span className="text-sm font-mono text-neon tracking-wider uppercase">Sobre mim</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold">
                Quem é <span className="text-gradient">Artur Dantas</span>
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Desenvolvedor Front-end apaixonado por tecnologia, com experiência em Angular,
                otimização de performance, integração com APIs REST e criação de interfaces
                modernas e responsivas. Formado em Telemática pelo IFPB, com bagagem adicional
                em suporte técnico N1 com foco em redes.
              </p>
            </div>

            {/* Photo right - 50% */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1 min-h-[400px] md:min-h-[500px]"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-primary/30 glow-primary">
                <img
                  src={arturProfile}
                  alt="Artur Dantas Fernandes"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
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
