"use client";

import { useInView } from "@/hooks/use-in-view";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  triggerOnce?: boolean;
};

const directionClass = {
  up: "reveal-from-up",
  down: "reveal-from-down",
  left: "reveal-from-left",
  right: "reveal-from-right",
  none: "",
};

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  triggerOnce = true,
}: ScrollRevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ triggerOnce });

  return (
    <div
      ref={ref}
      className={`reveal ${directionClass[direction]} ${inView ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function StaggerReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`stagger-parent ${inView ? "stagger-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
