import {
  ArrowUpRightIcon as ArrowUpRight,
  GraphIcon as Graph,
  SearchIcon as MagnifyingGlass,
  PlayIcon as Play,
} from "@kumi/icons"

import { Button } from "@kumi/ui/button"
import { NodeCanvas } from "@kumi/ui/node-canvas"
import { cn } from "@kumi/utils"

import { navigate } from "../../route"
import { SPOTLIGHT_EDGES, SPOTLIGHT_NODES } from "./landingData"
import { LANDING_CONTAINER, LANDING_PAD, LANDING_SECTION, Reveal, SectionHeader } from "./shared"

const CANVAS_FACTS = [
  {
    Icon: Graph,
    title: "Typed ports, snap grid",
    detail: "Wire output ports to inputs on a deterministic grid — no freehand spaghetti.",
  },
  {
    Icon: MagnifyingGlass,
    title: "Pan, zoom, inspect",
    detail: "Every node carries its config and output preview in a built-in inspector.",
  },
  {
    Icon: Play,
    title: "Wave playback built in",
    detail: "Execute runs the graph topologically so reviewers see order, not just structure.",
  },
] as const

export function CanvasSpotlightSection() {
  return (
    <section aria-label="Node canvas showcase" className={LANDING_SECTION}>
      <div className={cn(LANDING_CONTAINER, LANDING_PAD)}>
        <SectionHeader
          index="01"
          eyebrow="Spatial workflow canvas"
          title="Pipelines you can drag, wire and run."
          description="NodeCanvas ships pan and zoom, typed ports, an inspector and execution waves in one component — no external graph engine to adopt."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate("components/node-canvas")}
              className="min-h-11 gap-1.5"
            >
              NodeCanvas docs
              <ArrowUpRight size={14} weight="light" aria-hidden />
            </Button>
          }
        />

        <Reveal className="mt-10">
          <NodeCanvas
            title="RELAY-0420 Incident Remediation Flow"
            subtitle="Drag nodes · Click right port dot then left port dot to wire · Press Execute"
            defaultNodes={SPOTLIGHT_NODES}
            defaultEdges={SPOTLIGHT_EDGES}
            height={460}
            className="max-w-none"
          />
        </Reveal>

        <Reveal delayMs={80}>
          <ul className="mt-10 grid gap-8 border-t border-border/30 pt-8 sm:grid-cols-3 sm:gap-6">
            {CANVAS_FACTS.map((fact) => {
              const Icon = fact.Icon
              return (
                <li key={fact.title} className="flex gap-3">
                  <Icon
                    size={18}
                    weight="light"
                    className="mt-0.5 shrink-0 text-muted-foreground"
                    aria-hidden
                  />
                  <div>
                    <h3 className="text-base font-normal text-foreground">{fact.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed font-normal text-muted-foreground">
                      {fact.detail}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
