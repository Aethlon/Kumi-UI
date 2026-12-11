/* Smoke test over the canonical example plus interaction assertions on the
   focus/expand state (never animation timing). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CitedAnswer } from "./cited-answer"
import Example from "./examples/cited-answer"

const Story = () => <Example />

const SOURCES = [
  { title: "Relay handbook", host: "docs.kumi.example", snippet: "Heartbeats every 30 seconds; two misses mark a relay offline." },
  { title: "Fleet guide", host: "docs.kumi.example", snippet: "Last-seen timestamps are recorded per relay at ingest time." },
]
const TEXT = "Relays send a heartbeat every 30 seconds[1]. The dashboard flags stale relays[2]."

describe("cited-answer", () => {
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

  it("highlights the cited claim while a marker is focused", () => {
    const { container } = render(<CitedAnswer text={TEXT} sources={SOURCES} />)
    const marker = screen.getByRole("button", { name: /Source 1:/ })

    fireEvent.focus(marker)
    expect(screen.getByText(/FOCUSING SOURCE \[1\]/)).toBeTruthy()
    expect(container.querySelector("[data-highlighted]")).toBeTruthy()

    fireEvent.blur(marker)
    expect(screen.getByText(/HOVER SOURCE TO FOCUS CLAIM/)).toBeTruthy()
  })

  it("expands the source snippet with a staged grid reveal on activation", () => {
    const { container } = render(<CitedAnswer text={TEXT} sources={SOURCES} />)
    const marker = screen.getByRole("button", { name: /Source 2:/ })

    fireEvent.click(marker)
    const card = container.querySelectorAll('[data-slot="cited-answer-source"]')[1]
    expect(card?.getAttribute("data-expanded")).toBe("true")
    expect(card?.getAttribute("aria-expanded")).toBe("true")
    const snippet = card?.querySelector('[data-slot="cited-answer-snippet"]')
    expect(snippet?.className).toContain("grid-rows-[1fr]")
    expect(snippet?.className).toContain("transition-[grid-template-rows]")
  })

  it("gives markers and source links eased press and focus states", () => {
    render(<CitedAnswer text={TEXT} sources={SOURCES} />)
    const marker = screen.getByRole("button", { name: /Source 1:/ })
    expect(marker.className).toContain("active:scale-90")
    expect(marker.className).toContain("focus-visible:ring-3")
    expect(marker.className).toContain("ease-[var(--ease-snappy)]")
  })
})
