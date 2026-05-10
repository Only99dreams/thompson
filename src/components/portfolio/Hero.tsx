import { motion } from "framer-motion";
import portrait from "@/assets/emmanuel.jpg";
import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-primary/20 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[140px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.4fr_1fr] gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-muted-foreground mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Available for founding engineer & systems roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]"
          >
            Building <span className="text-gradient">scalable systems</span> for the future of Africa.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed"
          >
            I'm <span className="text-foreground font-medium">Emmanuel Ogie Thompson</span> — a backend & systems engineer designing infrastructure, AI-native platforms, and the digital rails powering emerging markets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a href="#projects" className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-gradient text-primary-foreground font-medium text-sm shadow-glow hover:scale-[1.02] transition-transform">
              View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass text-sm font-medium hover:bg-secondary transition">
              <Mail className="w-4 h-4" /> Book a Call
            </a>
            <a href="/resume.pdf" className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass text-sm font-medium hover:bg-secondary transition">
              <Download className="w-4 h-4" /> Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-14 grid grid-cols-3 gap-6 max-w-lg"
          >
            {[
              { k: "5+", v: "Years building" },
              { k: "4", v: "Startups co-built" },
              { k: "∞", v: "Systems shipped" },
            ].map((s) => (
              <div key={s.v}>
                <div className="text-2xl font-semibold text-gradient">{s.k}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative mx-auto lg:mx-0 w-full max-w-md"
        >
          <div className="absolute -inset-6 bg-emerald-gradient rounded-[2rem] opacity-30 blur-2xl animate-pulse-glow" />
          <div className="relative glass rounded-[2rem] p-2 shadow-elegant">
            <div className="relative overflow-hidden rounded-[1.6rem]">
              <img src={portrait} alt="Emmanuel Ogie Thompson" className="w-full aspect-square object-cover grayscale-[20%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>

            {/* Floating UI chips */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -top-4 -left-6 glass rounded-2xl px-4 py-2.5 shadow-elegant"
            >
              <div className="text-[10px] text-muted-foreground">SYSTEM STATUS</div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                All services nominal
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-5 -right-4 glass rounded-2xl px-4 py-2.5 shadow-elegant"
            >
              <div className="text-[10px] text-muted-foreground flex items-center gap-1"><Sparkles className="w-3 h-3" /> AI INFERENCE</div>
              <div className="text-xs font-mono">42ms · p99</div>
            </motion.div>
            <motion.div
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 7, repeat: Infinity, delay: 0.5 }}
              className="absolute top-1/2 -right-8 glass rounded-2xl px-3 py-2 shadow-elegant hidden md:block"
            >
              <div className="text-[10px] text-muted-foreground">REQ/SEC</div>
              <div className="text-xs font-mono text-primary">12,847</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}