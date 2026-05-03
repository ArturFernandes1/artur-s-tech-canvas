import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Github, Linkedin } from "lucide-react";

const contacts = [
  {
    title: "WhatsApp",
    value: "(83) 99615-9570",
    link: "https://wa.me/5583996159570",
    icon: <Phone size={20} />,
  },
  {
    title: "Email",
    value: "arturdantas121@gmail.com",
    link: "mailto:arturdantas121@gmail.com",
    icon: <Mail size={20} />,
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/in/arturdantas",
    link: "https://linkedin.com",
    icon: <Linkedin size={20} />,
  },
  {
    title: "GitHub",
    value: "github.com/arturdantas",
    link: "https://github.com",
    icon: <Github size={20} />,
  },
];

export function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 px-6 bg-black">
      <div ref={ref} className="mx-auto max-w-6xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Entre em <span className="text-primary">Contato</span>
          </h2>

          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Vamos trabalhar juntos? Entre em contato através dos canais abaixo
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 gap-6">
          {contacts.map((item, i) => (
            <motion.a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:scale-[1.02]"
            >
              {/* ICON */}
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition">
                {item.icon}
              </div>

              {/* TEXT */}
              <div>
                <h3 className="text-sm font-semibold text-card-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}