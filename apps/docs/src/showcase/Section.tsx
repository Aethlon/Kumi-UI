import type { ReactNode } from "react"
import { motion } from "motion/react"

import { cn } from "@kumi/utils"
import { fadeUp, staggerContainer } from "@kumi/ui/motion"

interface SectionProps {
  id: string
  title: string
  description?: string
  cols?: 1 | 2
  children: ReactNode
}

function Section({ id, title, description, cols = 1, children }: SectionProps) {
  return (
    <section className="pb-14">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mb-8"
      >
        <div className="flex items-baseline gap-4">
          <motion.p
            variants={fadeUp}
            className="font-dotmatrix text-xs tracking-widest text-muted-foreground"
          >
            {id}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-normal text-2xl tracking-tight text-foreground"
          >
            {title}
          </motion.h2>
        </div>
        {description ? (
          <motion.p
            variants={fadeUp}
            className="mt-2 max-w-2xl font-normal text-sm text-muted-foreground"
          >
            {description}
          </motion.p>
        ) : null}
      </motion.div>
      <div className={cn("grid gap-6 md:gap-8", cols === 2 && "md:grid-cols-2")}>
        {children}
      </div>
    </section>
  )
}

export { Section }
