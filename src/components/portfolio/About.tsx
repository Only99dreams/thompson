import { Section } from "./Section";
import { motion } from "framer-motion";
import { Atom, Network, Rocket, Globe2 } from "lucide-react";

const pillars = [
  { icon: Atom, title: "Physics-trained mind", text: "Background in Physics & Electronics — first principles, signals, systems thinking." },
  { icon: Network, title: "Backend & infrastructure", text: "Distributed services, event-driven architectures, performance at scale." },
  { icon: Rocket, title: "Founder-engineer", text: "Co-built four startups across commerce, AI automation, tourism and civic tech." },
  { icon: Globe2, title: "African innovation", text: "Building digital rails for emerging markets — payments, identity, logistics." },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={<><span className="text-gradient">Founder-engineer</span> building Africa's next infrastructure layer.</>}
      description="I think in systems — from electrons to economies. My work sits at the intersection of backend engineering, AI, and the platforms that move emerging markets forward. I build like a founder, ship like an operator, and architect like infrastructure depends on it — because it does."
    >
      <div className="grid md:grid-cols-2 gap-4">
        {pillars.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group glass rounded-2xl p-6 hover:border-primary/40 hover:-translate-y-1 transition-all"
          >
            <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4 group-hover:shadow-glow transition">
              <p.icon className="w-5 h-5" />
            </div>
            <h3 className="font-semibold tracking-tight">{p.title}</h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{p.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}