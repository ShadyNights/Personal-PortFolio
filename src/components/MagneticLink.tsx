"use client";

import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";
import { useReducedMotion } from "motion/react";

export default function MagneticLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  const onPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    event.currentTarget.style.setProperty("translate", `${x * 0.09}px ${y * 0.12}px`);
  };

  const onPointerLeave = (event: PointerEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty("translate", "0px 0px");
  };

  return <Link href={href} className={`${className} magnetic-link`} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>{children}</Link>;
}
