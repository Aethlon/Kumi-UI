import { ArrowUpRightIcon as ArrowUpRight } from "@kumi/icons"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@kumi/ui/accordion"
import { cn } from "@kumi/utils"

import { GITHUB_ISSUES_URL } from "./landingData"
import {
  LANDING_CONTAINER,
  LANDING_PAD,
  LANDING_SECTION,
  Reveal,
  SectionHeader,
} from "./shared"

const FAQS = [
  {
    value: "own",
    question: "Do I own the component source?",
    answer:
      "Yes. A registry add writes each component into your project as a plain file you can read, edit and diff — there is no runtime lock-in and no hosted component service to depend on.",
  },
  {
    value: "theming",
    question: "How does theming work?",
    answer:
      "Components consume semantic tokens only — background, card, brand and the rx signal hues — never raw values. Switch the theme and every surface follows: dark is the default, light maps through the same token names.",
  },
  {
    value: "install",
    question: "What do I need to install?",
    answer:
      "React 19, Tailwind CSS v4 and Kumi itself: npm install @aethlon/kumi-ui. Icons resolve through @kumi/icons, and Base UI primitives carry the keyboard and ARIA behaviour underneath.",
  },
  {
    value: "commercial",
    question: "Can I use it in commercial products?",
    answer:
      "Yes. Kumi is MIT licensed with no seat limits — use it commercially, fork it privately, or ship it publicly. Attribution is appreciated, never required.",
  },
  {
    value: "motion",
    question: "Is the motion safe for reduced-motion users?",
    answer:
      "Motion is eased tweens only — no spring physics. Loops pause cleanly on hover and focus, and everything collapses to its end state under prefers-reduced-motion.",
  },
] as const

export function FaqSection() {
  return (
    <section aria-label="Frequently asked questions" className={LANDING_SECTION}>
      <div className={cn(LANDING_CONTAINER, LANDING_PAD)}>
        <SectionHeader
          index="05"
          eyebrow="FAQ"
          title="Questions, answered plainly."
          description="The short version. Full props, accessibility notes and usage guides live on every component page."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="max-w-[38ch] text-base leading-relaxed font-normal text-muted-foreground">
              Something specific — a component request, a motion polish pass, an
              accessibility fix? Open an issue and it is tracked in public.
            </p>
            <a
              href={GITHUB_ISSUES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-md font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
            >
              Open a GitHub issue
              <ArrowUpRight size={12} weight="light" aria-hidden />
            </a>
          </Reveal>

          <Reveal className="lg:col-span-8" delayMs={80}>
            <Accordion>
              <div className="divide-y divide-border/25 border-y border-border/25">
                {FAQS.map((faq) => (
                  <AccordionItem key={faq.value} value={faq.value}>
                    <AccordionTrigger className="py-5 text-base">{faq.question}</AccordionTrigger>
                    <AccordionContent>
                      <p className="max-w-[62ch] leading-relaxed">{faq.answer}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </div>
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
