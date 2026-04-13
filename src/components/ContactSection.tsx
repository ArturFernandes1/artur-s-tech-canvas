import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 px-6 bg-surface">
      <div ref={ref} className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-mono text-neon tracking-wider uppercase">Contato</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold">
            Vamos <span className="text-gradient">conversar?</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <a
              href="mailto:arturdantas121@gmail.com"
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/40 group"
            >
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Email</p>
                <p className="text-sm font-medium text-card-foreground">arturdantas121@gmail.com</p>
              </div>
            </a>

            <a
              href="https://wa.me/5583996159570"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-neon/40 group"
            >
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-neon/10 text-neon group-hover:bg-neon/20 transition-colors">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">WhatsApp</p>
                <p className="text-sm font-medium text-card-foreground">(83) 99615-9570</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10 text-accent">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Localização</p>
                <p className="text-sm font-medium text-card-foreground">Campina Grande - PB</p>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-xl border border-border overflow-hidden h-[320px] md:h-full min-h-[280px]"
          >
            <iframe
              title="Campina Grande - PB"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63243.24284400942!2d-35.9349852!3d-7.2306138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ac1e2c600000001%3A0x7ac1e2c600000001!2sCampina%20Grande%2C%20PB!5e0!3m2!1spt-BR!2sbr!4v1680000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.8)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
