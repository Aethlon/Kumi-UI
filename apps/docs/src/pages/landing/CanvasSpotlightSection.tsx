import { ArrowUpRight } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { NodeCanvas } from "@kumi/ui/node-canvas"

import { navigate } from "../../route"
import { SPOTLIGHT_EDGES, SPOTLIGHT_NODES } from "./landingData"

export function CanvasSpotlightSection() {
  return (
    <section
      aria-label="Node canvas showcase"
      className="border-b border-border/30 bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 font-dotmatrix text-xs text-muted-foreground uppercase">
              <span className="text-foreground">01</span>
              <span aria-hidden className="h-px w-5 bg-border/60" />
              <span>Spatial workflow canvas</span>
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Visual pipelines like n8n, built natively in ash monochrome.
            </h2>
            <p className="mt-3 max-w-[58ch] text-base leading-relaxed font-normal text-muted-foreground">
              Drag nodes onto a snap grid, wire typed output ports to inputs,
              inspect node parameters, pan across the canvas, and simulate
              topological waves without pulling in heavy external graph engines.
            </p>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate("components/node-canvas")}
            className="gap-1.5"
          >
            Inspect NodeCanvas docs
            <ArrowUpRight size={14} weight="light" aria-hidden />
          </Button>
        </div>

        <div className="mt-10">
          <NodeCanvas
            title="RELAY-0420 Incident Remediation Flow"
            subtitle="Drag nodes · Click right port dot then left port dot to wire · Press Execute"
            defaultNodes={SPOTLIGHT_NODES}
            defaultEdges={SPOTLIGHT_EDGES}
            height={460}
            className="max-w-none"
          />
        </div>
      </div>
    </section>
  )
}
