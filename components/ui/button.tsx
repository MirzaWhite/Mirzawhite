import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-[0.26em] transition duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-resonance disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-porcelain text-obsidian hover:bg-resonance",
        ghost: "border border-white/15 bg-white/[0.03] text-porcelain hover:border-resonance/70 hover:text-resonance"
      }
    },
    defaultVariants: { variant: "primary" }
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, children, ...props }, ref) => (
  <button className={cn(buttonVariants({ variant }), className)} ref={ref} {...props}>
    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    <span className="relative z-10">{children}</span>
  </button>
));
Button.displayName = "Button";
