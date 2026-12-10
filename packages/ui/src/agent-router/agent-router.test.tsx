import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentRouter } from "./agent-router"
import Example from "./examples/agent-router"

const AGENTS = [
  { name: "Orchestrator", role: "Plans and delegates", confidence: 0.42 },
  { name: "Researcher", role: "Reads traces", confidence: 0.88, chosen: true },
  { name: "Coder", role: "Writes the patch", confidence: 0.76 },
]

describe("agent-router", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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

  it("routes to the pressed candidate and exposes selection state", () => {
    render(<AgentRouter request="Investigate RELAY-0420" agents={AGENTS} />)
    const researcher = screen.getByRole("button", { name: /Route to Researcher/ })
    expect(researcher.getAttribute("aria-pressed")).toBe("true")
    expect(researcher.getAttribute("data-selected")).toBe("true")

    const coder = screen.getByRole("button", { name: /Route to Coder/ })
    fireEvent.click(coder)
    expect(coder.getAttribute("aria-pressed")).toBe("true")
    expect(researcher.getAttribute("aria-pressed")).toBe("false")
    expect(researcher.getAttribute("data-selected")).toBeNull()
  })

  it("reveals the human-fallback banner and collapses it without unmounting", () => {
    const { container } = render(<AgentRouter request="Refund INV-88" agents={AGENTS} fallbackThreshold={0.8} />)
    const banner = container.querySelector('[data-slot="agent-router-fallback"]')
    expect(banner?.getAttribute("data-state")).toBe("closed")
    expect(banner?.className).toContain("[grid-template-rows:0fr]")
    expect(banner?.hasAttribute("inert")).toBe(true)

    fireEvent.click(screen.getByRole("button", { name: /Route to Orchestrator/ }))
    expect(banner?.getAttribute("data-state")).toBe("open")
    expect(banner?.className).toContain("[grid-template-rows:1fr]")
    expect(banner?.hasAttribute("inert")).toBe(false)

    fireEvent.click(screen.getByRole("button", { name: /Route to Researcher/ }))
    expect(banner?.getAttribute("data-state")).toBe("closed")
    expect(banner?.hasAttribute("inert")).toBe(true)
    expect(banner?.textContent).toContain("Escalating to person")
  })

  it("keeps eased press feedback and staggered card entrance", () => {
    const { container } = render(<AgentRouter request="Route me" agents={AGENTS} />)
    const card = screen.getByRole("button", { name: /Route to Orchestrator/ })
    expect(card.className).toContain("active:scale-[0.99]")
    expect(card.className).toContain("duration-200")
    expect(card.className).toContain("min-h-11")
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
  })
})
