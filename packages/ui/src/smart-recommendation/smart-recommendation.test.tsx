/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SmartRecommendation } from "./smart-recommendation"
import Example from "./examples/smart-recommendation"

const ITEMS = [
  {
    id: "rollback",
    label: "Roll back",
    title: "Roll back RELAY-0420",
    body: "Restores the previous backoff in minutes.",
    confidence: 0.87,
  },
  {
    id: "patch",
    label: "Patch retry",
    title: "Ship the retry backoff patch",
    body: "Caps jittered retries at three attempts.",
    confidence: 0.74,
  },
] as const

const Story = () => <Example />

describe("smart-recommendation", () => {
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

describe("SmartRecommendation", () => {
  it("shows the first suggestion with its printed confidence", () => {
    const { container } = render(<SmartRecommendation recommendations={[...ITEMS]} />)
    expect(container.querySelector('[data-slot="smart-recommendation"]')?.getAttribute("data-state")).toBe(
      "suggesting"
    )
    expect(screen.getByText("Roll back RELAY-0420")).toBeTruthy()
    expect(screen.getByText("87%")).toBeTruthy()
  })

  it("moves the selection when an alternative pill is pressed", async () => {
    render(<SmartRecommendation recommendations={[...ITEMS]} />)
    const pill = screen.getByRole("button", { name: /show patch retry/i })
    expect(pill.getAttribute("aria-pressed")).toBe("false")
    expect(pill.className).toContain("min-h-11")
    expect(pill.className).toContain("active:scale-[0.98]")
    fireEvent.click(pill)
    expect(pill.getAttribute("aria-pressed")).toBe("true")
    // AnimatePresence mode="wait" crossfades the body in after the exit.
    expect(await screen.findByText("Ship the retry backoff patch")).toBeTruthy()
    expect(screen.getByText("74%")).toBeTruthy()
  })

  it("accepts with a printed Accepted state and undo returns to suggesting", async () => {
    const onAccept = vi.fn()
    const { container } = render(
      <SmartRecommendation recommendations={[...ITEMS]} onAccept={onAccept} />
    )
    fireEvent.click(screen.getByRole("button", { name: /^accept$/i }))
    expect(onAccept).toHaveBeenCalledWith("rollback")
    expect(
      container
        .querySelector('[data-slot="smart-recommendation"]')
        ?.getAttribute("data-state")
    ).toBe("accepted")
    expect(await screen.findByText(/accepted · roll back relay-0420/i)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /undo/i }))
    expect(
      container
        .querySelector('[data-slot="smart-recommendation"]')
        ?.getAttribute("data-state")
    ).toBe("suggesting")
    expect(await screen.findByText("Roll back RELAY-0420")).toBeTruthy()
  })

  it("dismisses with a printed Dismissed state", async () => {
    const onDismiss = vi.fn()
    render(<SmartRecommendation recommendations={[...ITEMS]} onDismiss={onDismiss} />)
    fireEvent.click(screen.getByRole("button", { name: /^dismiss$/i }))
    expect(onDismiss).toHaveBeenCalledWith("rollback")
    expect(await screen.findByText(/dismissed · roll back relay-0420/i)).toBeTruthy()
  })

  it("shows the empty notice with no recommendations", () => {
    render(<SmartRecommendation recommendations={[]} />)
    expect(screen.getByText("No suggestion available.")).toBeTruthy()
  })

  it("example stays static under reduced motion and hands over on interaction", async () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static"
    )
    expect(screen.getByText(/Roll back RELAY-0420 to the last stable config/i)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /show patch retry/i }))
    expect(await screen.findByText(/Ship the retry backoff patch to checkout/i)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over"
    )
  })
})
