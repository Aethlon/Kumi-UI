/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { InlineCitation, SourceCard } from "./source-card"
import Example from "./examples/source-card"

const Story = () => <Example />

describe("source-card", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})

describe("SourceCard", () => {
  it("renders the source as an external link with host, snippet and index", () => {
    render(
      <SourceCard
        index={1}
        title="Relay telemetry handbook"
        url="https://www.example.com/telemetry"
        snippet="Heartbeats arrive every 30 seconds."
      />
    )
    const link = screen.getByRole("link", { name: /relay telemetry handbook/i })
    expect(link.getAttribute("href")).toBe("https://www.example.com/telemetry")
    expect(link.getAttribute("target")).toBe("_blank")
    expect(link.className).toContain("s02-reveal")
    expect(link.className).toContain("active:scale-[0.98]")
    expect(link.className).toContain("focus-visible:ring-3")
    expect(screen.getByText("example.com")).toBeTruthy()
    expect(screen.getByText("01")).toBeTruthy()
  })

  it("citation trigger is a touch target and toggles its popover", () => {
    render(
      <InlineCitation
        index={2}
        title="Vector search: scoring"
        url="https://example.com/vector/scoring"
        snippet="Relevance is cosine similarity."
      />
    )
    const trigger = screen.getByRole("button", { name: /source 2: vector search: scoring/i })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(trigger.getAttribute("aria-expanded")).not.toBe("true")
    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByText("Relevance is cosine similarity.")).toBeTruthy()
    const openLink = screen.getByRole("link", { name: /open source/i })
    expect(openLink.className).toContain("min-h-11")
    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).not.toBe("true")
  })

  it("example shows all sources statically under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static"
    )
    expect(screen.getByText("3/3 sources retrieved")).toBeTruthy()
    expect(screen.getByText("Incident 0420 postmortem")).toBeTruthy()
  })
})
