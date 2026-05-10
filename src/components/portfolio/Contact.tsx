import { Section } from "./Section";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter, Send, MessageCircle, ArrowUpRight } from "lucide-react";

const channels = [
  { icon: Mail, label: "Email", value: "emmanuel@ogie.dev", href: "mailto:emmanuel@ogie.dev" },
  { icon: Linkedin, label: "LinkedIn", value: "/in/emmanuelogie", href: "#" },
  { icon: Github, label: "GitHub", value: "@emmanuelogie", href: "#" },
  { icon: Twitter, label: "X / Twitter", value: "@eotbuilds", href: "#" },
  { icon: MessageCircle, label: "WhatsApp", value: "Direct line", href: "#" },
  { icon: Send, label: "Telegram", value: "@eotbuilds", href: "#" },
];

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Let's Build"
      title={<>Let's architect something that <span className="text-gradient">outlives the cycle</span>.</>}
      description="Open to founding engineer roles, technical advisory, and serious collaborations on infrastructure, AI, and African tech."
    >
      <div className="grid md:grid-cols-3 gap-4">
        {channels.map((c, i) => (
          <motion.a
            key={c.label}
            href={c.href}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group relative glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 hover:-translate-y-1 transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-emerald-gradient opacity-0 group-hover:opacity-10 transition-opacity" />
            <div className="relative w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:shadow-glow transition">
              <c.icon className="w-5 h-5" />
            </div>
            <div className="relative flex-1">
              <div className="text-xs text-muted-foreground">{c.label}</div>
              <div className="font-medium text-sm">{c.value}</div>
            </div>
            <ArrowUpRight className="relative w-4 h-4 text-muted-foreground group-hover:text-primary transition" />
          </motion.a>
        ))}
      </div>

      <div className="mt-16 relative glass rounded-3xl p-10 md:p-14 text-center overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient opacity-50" />
        <div className="relative">
          <h3 className="text-3xl md:text-4xl font-semibold tracking-tight">Ready to ship the future?</h3>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Whether it's infrastructure, AI, or your next 0→1 — let's design it like it matters.</p>
          <a href="mailto:emmanuel@ogie.dev" className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-gradient text-primary-foreground font-medium text-sm shadow-glow hover:scale-[1.02] transition">
            Start a conversation <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} Emmanuel Ogie Thompson — Engineered with intention.</div>
        <div className="font-mono">v1.0 · Lagos / Remote / Earth</div>
      </footer>
    </Section>
  );
}