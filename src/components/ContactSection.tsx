import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Github, Linkedin } from "lucide-react";

const contacts = [
  {
    icon: <Phone size={20} />,
    label: "WhatsApp",
    value: "(83) 99615-9570",
    href: "https://wa.me/5583996159570",
  },
  {
    icon: <Mail size={20} />,
    label: "Email",
    value: "arturdantas121@gmail.com",
    href: "mailto:arturdantas121@gmail.com",
  },
  {
    icon: <Linkedin size={20} />,
    label: "LinkedIn",
    value: "linkedin.com/in/arturdantas",
    href: "https://www.linkedin.com/in/artur-fernandes-b9186926b/",
  },
  {
    icon: <Github size={20} />,
    label: "GitHub",
    value: "github.com/arturdantas",
    href: "https://github.com/ArturFernandes1",
  },
];

export function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 px-6">
      <div ref={ref} className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">
            Entre em <span className="text-gradient">Contato</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Vamos trabalhar juntos? Entre em contato através dos canais abaixo
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.08 * i }}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/40 group"
            >
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                {c.icon}
              </div>
              <div>
                <p className="text-sm font-semibold text-card-foreground">{c.label}</p>
                <p className="text-sm text-muted-foreground">{c.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
