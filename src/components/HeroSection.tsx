import { motion } from "framer-motion";
import { Github, Linkedin, ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(oklch(0.65 0.22 270 / 40%) 1px, transparent 1px),
                          linear-gradient(90deg, oklch(0.65 0.22 270 / 40%) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block mb-4 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary tracking-wider uppercase">
            Disponível para novos projetos
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight"
        >
          Artur Dantas
          <br />
          <span className="text-gradient">Fernandes</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-2 text-lg sm:text-xl font-mono text-neon tracking-wide"
        >
          Desenvolvedor Frontend
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-xl mx-auto text-muted-foreground leading-relaxed"
        >
          Criando experiências digitais com foco em performance, acessibilidade
          e interfaces modernas que encantam usuários.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:scale-105 glow-primary"
          >
            Entrar em Contato
          </a>
          <a
            href="https://github.com/ArturFernandes1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-11 w-11 rounded-lg border border-border bg-secondary text-foreground transition-all duration-200 hover:border-primary/50 hover:scale-105"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/artur-fernandes-b9186926b/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-11 w-11 rounded-lg border border-border bg-secondary text-foreground transition-all duration-200 hover:border-primary/50 hover:scale-105"
          >
            <Linkedin size={18} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16"
        >
          <a href="#about" className="inline-flex animate-bounce text-muted-foreground hover:text-foreground transition-colors">
            <ArrowDown size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
