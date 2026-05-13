"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const craft = [
  ["Grip", "Holds when everything is on the line."],
  ["Willow", "Selected for a response you can feel before you hear it."],
  ["Spine", "Balance that doesn’t shift when the game does."],
  ["Edge", "Mass distributed for clean violence without wasted motion."],
  ["Handle", "A tuned bridge between instinct, wrist, and blade."]
];

const products = [
  { name: "RZN8 Pro One", note: "Match-grade English willow", price: "$520" },
  { name: "RZN8 Control", note: "Low middle. Fast hands.", price: "$430" },
  { name: "RZN8 Apex", note: "Elite balance profile", price: "$680" }
];

function useStoryAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 54, filter: "blur(18px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 82%", end: "bottom 52%", scrub: 0.8 }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-voice]").forEach((element, index) => {
        gsap.fromTo(
          element,
          { opacity: 0.08, x: index % 2 ? 70 : -70 },
          { opacity: 1, x: 0, scrollTrigger: { trigger: element, start: "top 78%", end: "top 38%", scrub: true } }
        );
      });
    });

    return () => ctx.revert();
  }, []);
}

function MagneticCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 20 });
  const springY = useSpring(y, { stiffness: 180, damping: 20 });

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.08);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.08);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function StorySections() {
  useStoryAnimations();

  return (
    <main className="noise relative z-10">
      <section className="relative flex min-h-screen items-end px-6 pb-16 pt-28 md:px-12 lg:px-20">
        <div className="absolute left-6 top-6 text-sm font-semibold tracking-[0.5em] text-white/80 md:left-12">RZN8</div>
        <div className="max-w-5xl">
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.1 }} className="mb-5 text-xs uppercase tracking-[0.42em] text-resonance">
            Premium cricket bats / Resonate
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 56, filter: "blur(16px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 2.25, duration: 1.1 }} className="font-display text-[17vw] leading-[0.78] tracking-[-0.04em] md:text-[11rem] lg:text-[14rem]">
            YOU GOT THIS.<br />THE GAME&apos;S YOURS.
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.85 }} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button>Explore The Craft</Button>
            <Button variant="ghost">Enter Performance</Button>
          </motion.div>
        </div>
      </section>

      <section className="grid min-h-[130vh] place-items-center px-6 py-32">
        <div className="w-full max-w-6xl space-y-10">
          {["Not the crowd.", "Not the pressure.", "Not the noise.", "Your voice."].map((line) => (
            <h2 key={line} data-voice className="scroll-copy font-display text-[18vw] leading-none tracking-[-0.03em] text-white md:text-[8rem]">
              {line}
            </h2>
          ))}
        </div>
      </section>

      <section className="min-h-[150vh] px-6 py-32 md:px-12 lg:px-20">
        <div className="sticky top-20 ml-auto max-w-xl" data-reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.42em] text-resonance">Exploded craft</p>
          <h2 className="font-display text-6xl leading-[0.88] md:text-8xl">A bat broken into feeling.</h2>
          <p className="mt-6 text-lg leading-8 text-white/62">Scroll through the object as if the film has slowed down. Every layer separates to reveal why the moment feels quieter in your hands.</p>
        </div>
        <div className="mt-[42vh] grid gap-5 md:grid-cols-2 lg:max-w-4xl">
          {craft.map(([title, copy]) => (
            <Card key={title} data-reveal className="p-7">
              <p className="text-xs uppercase tracking-[0.38em] text-resonance">{title}</p>
              <h3 className="mt-6 text-2xl font-semibold text-white">{copy}</h3>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid min-h-screen place-items-center px-6 py-32 text-center">
        <div data-reveal className="max-w-4xl">
          <div className="mx-auto mb-10 h-px w-64 gold-hairline" />
          <h2 className="font-display text-[16vw] leading-[0.82] tracking-[-0.03em] md:text-9xl">RESONATE</h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl leading-9 text-white/65">The point where you and your gear stop feeling separate.</p>
          <div className="mx-auto mt-9 flex h-20 max-w-md items-end justify-center gap-1 opacity-80">
            {Array.from({ length: 42 }).map((_, i) => <span key={i} className="w-1 rounded-full bg-resonance/70" style={{ height: `${18 + Math.abs(Math.sin(i * 0.55)) * 58}px` }} />)}
          </div>
        </div>
      </section>

      <section className="min-h-screen px-6 py-32 md:px-12 lg:px-20">
        <div className="max-w-3xl" data-reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.42em] text-resonance">Performance under pressure</p>
          <h2 className="font-display text-7xl leading-[0.86] md:text-[10rem]">Engineered to stay true under pressure.</h2>
          <p className="mt-8 text-lg leading-8 text-white/64">Floodlights. Breath. Sweat in the palms. The scoreboard asking a question. RZN8 is tuned to answer with balance, control, and a sound that cuts through everything.</p>
        </div>
      </section>

      <section className="px-6 py-32 md:px-12 lg:px-20">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.42em] text-resonance">WooCommerce-ready showcase</p>
            <h2 className="font-display text-6xl md:text-8xl">Chosen instruments.</h2>
          </div>
          <p className="max-w-md text-white/55">Cards are structured for a headless WordPress/WooCommerce feed while preserving the campaign-first pacing.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <MagneticCard key={product.name}>
              <Card className="group min-h-[430px] p-6 transition duration-500 hover:border-resonance/50">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.32em] text-white/45">
                  <span>RZN8</span><ArrowUpRight className="transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-resonance" size={18} />
                </div>
                <div className="my-12 h-48 rounded-full bg-gradient-to-b from-resonance/25 via-white/5 to-transparent blur-2xl" />
                <h3 className="text-3xl font-semibold">{product.name}</h3>
                <p className="mt-3 text-white/52">{product.note}</p>
                <p className="mt-9 text-sm uppercase tracking-[0.32em] text-resonance">{product.price}</p>
              </Card>
            </MagneticCard>
          ))}
        </div>
      </section>

      <section className="grid min-h-screen place-items-center px-6 py-32 text-center">
        <div data-reveal>
          <p className="text-2xl text-white/56 md:text-4xl">When everything is on the line…</p>
          <div className="my-16 h-24" />
          <h2 className="font-display text-[22vw] leading-[0.78] tracking-[-0.04em] md:text-[13rem]">You got this.</h2>
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.72em] text-resonance">RZN8</p>
        </div>
      </section>
    </main>
  );
}
