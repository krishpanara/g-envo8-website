"use client"

import { motion, type HTMLMotionProps, type Variants } from "framer-motion"

const ease = [0.21, 0.47, 0.32, 0.98] as const

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number
  y?: number
  x?: number
  once?: boolean
}

/** Fades and slides content in when it scrolls into view. */
export function Reveal({ delay = 0, y = 24, x = 0, once = true, children, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

/** Parent that staggers its <StaggerItem> children into view. */
export function Stagger({ children, ...props }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} {...props}>
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, ...props }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={item} {...props}>
      {children}
    </motion.div>
  )
}
