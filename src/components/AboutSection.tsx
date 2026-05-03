import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import arturProfile from "../assets/artur_profile.png";

export function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="about" className="py-24 px-6 bg-black">
      <div ref={ref} className="mx-auto max-w-7xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Sobre <span className="text-[#5E7EFF]">Mim</span>
          </h2>
        </motion.div>

        {/* CONTEÚDO */}
        <div className="grid md:grid-cols-[40%_60%] items-center gap-12">

          {/* IMAGEM */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="flex justify-center md:justify-start"
          >
            <div className="relative w-[280px] md:w-[320px] h-[360px] md:h-[400px] rounded-2xl overflow-hidden">

              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl border border-[#5E7EFF]/40 shadow-[0_0_30px_rgba(94,126,255,0.4)]"></div>

              <img
                src={arturProfile}
                alt="Artur Fernandes"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* TEXTO */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            className="text-gray-300 space-y-6 text-sm md:text-base leading-relaxed"
          >
            <p>
              Sou desenvolvedor web com foco em Front-end, com experiência na construção de interfaces modernas, responsivas e de alta performance. Trabalho principalmente com React, Angular, TypeScript e Tailwind CSS, criando layouts escaláveis e com excelente experiência de usuário, além de integração com APIs REST.
            </p>

            <p>
              Graduado em Tecnologia em Telemática pelo IFPB, com base sólida em redes, sistemas e desenvolvimento, além de experiência com suporte técnico N1, o que contribui para uma visão prática na resolução de problemas.
            </p>

            <p>
              No dia a dia, busco evoluir constantemente através de projetos pessoais, explorando novas tecnologias, boas práticas e padrões de desenvolvimento para construir soluções cada vez mais eficientes e bem estruturadas.
            </p>

            {/* BOTÃO */}
          <a
              href="/cv-artur-fernandes.pdf"
              download="Artur-Fernandes-CV.pdf"
              className="mt-6 inline-flex items-center gap-2 border border-primary/30 px-5 py-2.5 rounded-lg text-primary hover:bg-primary/10 transition-all"
            >
              Download CV
              <ArrowDown size={18} />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}