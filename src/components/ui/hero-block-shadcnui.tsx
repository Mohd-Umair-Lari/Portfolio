import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

const socials = [
  { icon: Github, href: "https://github.com/Mohd-Umair-Lari", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/mohd-umair-lari-872594288/",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:umairlari0786@gmail.com", label: "Email" },
];

export function HeroBlock() {
  const reduce = useReducedMotion();
  return (
    <section
      id="top"
      className="hero-screen relative flex w-full items-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-line-grid" aria-hidden />

      <motion.div
        variants={staggerContainer(0.15)}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="relative z-10 mx-auto w-full max-w-6xl px-6 text-left"
      >
        <motion.div variants={fadeUp} className="mb-8 inline-block">
          <Avatar className="h-24 w-24 md:h-28 md:w-28 border-4 border-gold/30 shadow-glow ring-4 ring-gold/15">
            <AvatarImage
              src="/profile.jpg"
              alt="Mohd Umair Lari"
              className="object-cover object-center"
            />
            <AvatarFallback className="bg-primary font-display text-2xl font-bold text-primary-foreground">
              UL
            </AvatarFallback>
          </Avatar>
        </motion.div>

        <motion.p variants={fadeUp} className="eyebrow mb-5">
          AI/ML Engineer · Researcher · Builder
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="mb-3 max-w-4xl text-6xl font-bold tracking-[-0.06em] text-foreground md:text-8xl font-display"
        >
          Mohd Umair Lari
        </motion.h1>

        <motion.p variants={fadeUp} className="mb-6 text-2xl font-medium text-gold md:text-4xl">
          Building intelligent digital products.
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          Engineering intelligent, cloud-native systems — from RAG pipelines and Monte Carlo finance
          to edge-native IoT security, published with IEEE and Springer.
        </motion.p>

        <motion.div variants={fadeUp} className="mb-10 flex flex-wrap gap-4">
          <Button size="lg" variant="hero" asChild>
            <a href="mailto:umairlari0786@gmail.com">
              <Mail />
              Get in Touch
            </a>
          </Button>
          <Button size="lg" variant="accent" asChild>
            <a href="#projects">
              View Projects
              <ArrowDown />
            </a>
          </Button>
        </motion.div>

        <motion.div variants={fadeUp} className="flex gap-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="surface surface-interactive flex h-11 w-11 items-center justify-center rounded-full text-foreground hover:bg-primary hover:text-primary-foreground"
            >
              <social.icon className="h-5 w-5" />
            </a>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.7 },
          y: { delay: 1.4, duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-gold transition-colors"
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
