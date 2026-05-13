# RZN8 — Cinematic 3D Storytelling Landing Page

RZN8 stands for **Resonate**: the moment where a cricket bat stops feeling like equipment and starts feeling like an extension of the player.

This project is a desktop-first, responsive Next.js 15 campaign landing page built to feel like an interactive sports film rather than a conventional ecommerce homepage.

## Stack

- Next.js 15 App Router
- React 19
- React Three Fiber + Three.js + Drei
- GSAP ScrollTrigger for scroll-synced storytelling typography
- Framer Motion for UI reveals and magnetic product interactions
- Lenis for smooth scrolling
- TailwindCSS with shadcn/ui-style reusable primitives

## Experience Architecture

```text
app/
  layout.tsx              Global fonts, metadata, theme shell
  page.tsx                Experience composition
components/
  Preloader.tsx           Opening black-screen line and metallic particle reveal
  SmoothScroll.tsx        Lenis frame loop
  CinematicAudio.tsx      Opt-in Web Audio stadium ambience and low resonance
  StorySections.tsx       Hero, voice, craft, resonance, pressure, product, finale
  three/Rzn8Scene.tsx     Persistent R3F cinematic product scene
  ui/button.tsx           shadcn/ui-style CTA primitive
  ui/card.tsx             shadcn/ui-style glass/matte card primitive
lib/
  utils.ts                Classname composition helper
```

## Scroll Storytelling System

The WebGL canvas is fixed behind the document. The page scroll drives the camera, product separation, tunnel reveal, and resonance shockwave by sampling normalized scroll progress inside the R3F render loop. Text and interface moments use GSAP ScrollTrigger so typography can feel paced like a campaign film.

Key beats:

1. **Preloader** — black field, glowing hairline, metallic particles, “There’s always a voice.”
2. **Hero** — floating bat, cinematic lighting, mouse-reactive rotation, dust volume.
3. **The Voice** — stadium-tunnel mood and staggered scroll typography.
4. **3D Bat Experience** — procedural bat separates into grip, willow, spine, edge, and handle; the structure can be swapped for an optimized GLB asset.
5. **Resonate** — scroll-triggered shockwave and waveform visual.
6. **Performance Under Pressure** — floodlight atmosphere and match-pressure copy.
7. **Product Showcase** — WooCommerce-ready premium cards with magnetic hover behavior.
8. **Finale** — minimal black ending and RZN8 signoff.

## 3D / Shader Direction

- Use a physically lit bat with rough willow, metallic black branding, and gold accent materials.
- Add fog to compress depth and create stadium tunnel silhouettes.
- Use a reflector floor for luxury-product grounding without an ecommerce plinth feel.
- Keep post-processing optional; prefer high FPS and restrained atmospheric effects.
- For production, replace the procedural bat in `components/three/Rzn8Scene.tsx` with a Draco-compressed GLB loaded through `useGLTF`, then prefetch the model route and keep mesh/material references for scroll-based exploded transforms.

## WooCommerce Integration Plan

The product cards are intentionally isolated in `StorySections.tsx` so they can be replaced with data from a headless WordPress/WooCommerce endpoint. Recommended production flow:

1. Fetch products in a server component or route handler using WooCommerce credentials kept in environment variables.
2. Normalize `name`, `price`, `slug`, `images`, and premium product attributes.
3. Pass the normalized array into a client showcase component that preserves magnetic hover and matte-glass art direction.
4. Defer product imagery below the storytelling fold and use responsive `next/image` assets.

## Performance Best Practices

- The R3F scene is dynamically imported with SSR disabled to keep the server render stable.
- Canvas DPR is capped at `1.75` and `powerPreference` is set to `high-performance`.
- Dust particles use a single `Points` draw call.
- Scroll state is sampled in the render loop rather than forcing React state updates every frame.
- The UI uses CSS transforms, opacity, and filters for compositor-friendly motion.
- Audio is opt-in and generated with Web Audio, avoiding large ambience files in the critical path.
