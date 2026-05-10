import { Section } from "./Section";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const essays = [
  { title: "The infrastructure layer Africa is missing", topic: "Infrastructure", read: "8 min read" },
  { title: "Designing AI systems for emerging markets", topic: "AI Systems", read: "6 min read" },
  { title: "Why founders should think in queues, not features", topic: "Engineering", read: "5 min read" },
  { title: "Scalability is a product decision, not a tech one", topic: "Strategy", read: "7 min read" },
];

export function Thoughts() {
  return (
    <Section
      id="thoughts"
      eyebrow="Field Notes"
      title={<>Essays on <span className="text-gradient">systems, scale & strategy</span>.</>}
    >
      <div className="grid md:grid-cols-2 gap-4">
        {essays.map((e, i) => (
          <motion.a
            key={e.title}
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="group glass rounded-2xl p-6 flex items-start justify-between gap-4 hover:border-primary/40 transition"
          >
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-primary">{e.topic}</div>
              <h3 className="text-xl font-semibold mt-2 leading-snug group-hover:text-gradient transition-all">{e.title}</h3>
              <div className="text-xs text-muted-foreground mt-3">{e.read}</div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </motion.a>
        ))}
      </div>
    </Section>
  );
}