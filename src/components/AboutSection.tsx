import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download } from "lucide-react";
import arturProfile from "@/assets/artur-profile.png";

export function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6">
      <div ref={ref} className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-4xl sm:text-5xl font-bold mb-16"
        >
          Sobre <span className="text-gradient">Mim</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex justify-center md:justify-start"
          >
            <div className="relative w-full max-w-sm aspect-square rounded-2xl overflow-hidden border-2 border-primary/40 glow-primary">
              <img
                src={arturProfile}
                alt="Artur Dantas Fernandes"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Text right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-muted-foreground leading-relaxed"
          >
            <p>
              Sou desenvolvedor web com foco em Front-end, com experiência na construção de
              interfaces modernas, responsivas e de alta performance. Trabalho principalmente
              com React, Angular, TypeScript e Tailwind CSS, criando layouts escaláveis e com
              excelente experiência de usuário, além de integração com APIs REST.
            </p>
            <p>
              Graduado em Tecnologia em Telemática pelo IFPB, com base sólida em redes,
              sistemas e desenvolvimento, além de experiência com suporte técnico N1, o que
              contribui para uma visão prática na resolução de problemas.
            </p>
            <p>
              No dia a dia, busco evoluir constantemente através de projetos pessoais,
              explorando novas tecnologias, boas práticas e padrões de desenvolvimento para
              construir soluções cada vez mais eficientes e bem estruturadas.
            </p>

            <div className="pt-4">
              <a
                href="/artur-fernandes-cv.pdf"
                download="Artur-Fernandes-CV.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary/20"
              >
                Download CV <Download size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
