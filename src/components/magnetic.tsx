"use client";

import {
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import clsx from "clsx";

type MagneticProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  strength?: number;
};

/** Soft magnetic pull toward the cursor — disabled under prefers-reduced-motion. */
export function Magnetic({
  children,
  className,
  strength = 14,
  ...rest
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate3d(${(x / r.width) * strength}px, ${(y / r.height) * strength}px, 0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0,0,0)";
  };

  return (
    <div
      ref={ref}
      className={clsx("inline-block will-change-transform transition-transform duration-200 ease-out", className)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ "--magnetic": strength } as CSSProperties}
      {...rest}
    >
      {children}
    </div>
  );
}
