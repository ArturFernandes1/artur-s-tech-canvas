import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Desenvolvedor Frontend",
    company: "Projetos com Angular",
    period: "1 ano",
    description:
      "Desenvolvimento de interfaces responsivas com Angular, integração com APIs REST, otimização de performance e boas práticas de código. Foco em componentização, gerenciamento de estado e testes.",
    techs: ["Angular", "TypeScript", "RxJS", "REST APIs", "Jest"],
  },
  {
    role: "Suporte Técnico N1",
    company: "Infraestrutura & Redes",
    period: "7 meses",
    description:
      "Atendimento e resolução de chamados técnicos, troubleshooting de redes, configuração de equipamentos e suporte a usuários. Foco em agilidade e qualidade no atendimento.",
    techs: ["Redes", "TCP/IP", "Troubleshooting", "Help Desk"],
  },
  {
    role: "Analista de Sistemas",
    company: "Experiência profissional",
    period: "Atual • 2 meses",
    description:
      "Atuação na análise, desenvolvimento e manutenção de sistemas, levantamento de requisitos e integração de soluções. Foco em organização de código, performance e melhoria contínua.",
    techs: ["Node.js", "APIs REST", "SQL", "Git", "Análise de Sistemas"],
  },
];

export function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 px-6">
      <div ref={ref} className="mx-auto max-w-4xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-mono text-neon tracking-wider uppercase">
            Carreira
          </span>

          <h2 className="mt-2 text-3xl sm:text-4xl font-bold">
            Experiência <span className="text-gradient">Profissional</span>
          </h2>
        </motion.div>

        {/* TIMELINE */}
        <div className="relative">

          {/* Linha */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 * i }}
                className={`relative flex flex-col md:flex-row ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-start gap-8`}
              >

                {/* DOT */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 h-4 w-4 rounded-full border-2 border-primary bg-background z-10" />

                {/* CARD */}
                <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)]`}>
                  <div className="rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30">

                    {/* PERÍODO */}
                    <div className="flex items-center gap-2 text-primary mb-1">
                      <Briefcase size={16} />
                      <span className="text-xs font-mono tracking-wider uppercase">
                        {exp.period}
                      </span>
                    </div>

                    {/* ROLE */}
                    <h3 className="text-xl font-bold text-card-foreground">
                      {exp.role}
                    </h3>

                    {/* COMPANY */}
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {exp.company}
                    </p>

                    {/* DESCRIPTION */}
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>

                    {/* TECHS */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.techs.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}