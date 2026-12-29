import React from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal";

export function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const Component = as;
  const { ref, isVisible } = useScrollReveal();

  return (
    <Component
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-element ${isVisible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </Component>
  );
}