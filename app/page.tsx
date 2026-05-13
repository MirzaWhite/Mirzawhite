"use client";

import dynamic from "next/dynamic";
import { CinematicAudio } from "@/components/CinematicAudio";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { StorySections } from "@/components/StorySections";

const Rzn8Scene = dynamic(() => import("@/components/three/Rzn8Scene").then((mod) => mod.Rzn8Scene), { ssr: false });

export default function Home() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Rzn8Scene />
      <StorySections />
      <CinematicAudio />
    </>
  );
}
