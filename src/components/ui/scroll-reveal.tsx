"use client";

import {
  motion,
  type Transition,
  type UseInViewOptions,
  useInView,
  type Variant,
} from "framer-motion";
import { type ReactNode, useRef, useState } from "react";

export type ScrollRevealProps = {
  children: ReactNode;
  variants?: {
    hidden: Variant;
    visible: Variant;
  };
  transition?: Transition;
  viewOptions?: UseInViewOptions;
  as?: keyof typeof motion;
  once?: boolean;
  className?: string;
};

const defaultVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function ScrollReveal({
  children,
  variants = defaultVariants,
  transition = { duration: 0.55, ease: "easeOut" },
  viewOptions = { amount: 0.2, once: true },
  as = "div",
  once,
  className,
}: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, viewOptions);
  const [isViewed, setIsViewed] = useState(false);

  const MotionComponent = motion[as] as typeof motion.div;

  return (
    <MotionComponent
      animate={isInView || isViewed ? "visible" : "hidden"}
      initial="hidden"
      onAnimationComplete={() => {
        if (once ?? viewOptions.once) setIsViewed(true);
      }}
      ref={ref}
      transition={transition}
      variants={variants}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}

export default ScrollReveal;
