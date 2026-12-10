import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import Example from "./examples/tooltip"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip"

afterEach(cleanup)

function expectResolvableAriaReferences(container: HTMLElement) {
  const attrs = ["aria-labelledby", "aria-describedby"]
  for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
    for (const attr of attrs) {
      for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
        const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
        expect(target, `${attr}=${id} resolves`).toBeTruthy()
      }
    }
  }
}

describe("tooltip", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    expectResolvableAriaReferences(container)
  })

  it("opens on hover and closes on Escape", async () => {
    render(
      <TooltipProvider delay={0}>
        <Tooltip>
          <TooltipTrigger>Hover target</TooltipTrigger>
          <TooltipContent>Contextual label</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )

    fireEvent.mouseEnter(screen.getByRole("button", { name: "Hover target" }))
    expect(await screen.findByText("Contextual label")).toBeTruthy()

    fireEvent.keyDown(document.body, { key: "Escape" })
    await waitFor(() => expect(screen.queryByText("Contextual label")).toBeNull())
  })

  it("opens on focus and describes the trigger with the popup id", async () => {
    render(
      <TooltipProvider delay={0}>
        <Tooltip>
          <TooltipTrigger>Focus target</TooltipTrigger>
          <TooltipContent>Focus label</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )

    const trigger = screen.getByRole("button", { name: "Focus target" })
    expect(trigger.getAttribute("aria-describedby")).toBeNull()

    fireEvent.focus(trigger)
    const popup = await screen.findByText("Focus label")
    const id = popup.closest('[role="tooltip"]')?.id

    expect(id).toBeTruthy()
    expect(trigger.getAttribute("aria-describedby")).toBe(id)
    expect(document.getElementById(id as string)).toBeTruthy()
    // 390px contract: the tooltip can never exceed the viewport minus 12px.
    expect(popup.closest('[role="tooltip"]')?.className).toContain(
      "max-w-[calc(100vw-1.5rem)]"
    )
  })

  it("keeps the exit animation on data-closed so reduced motion can collapse it", async () => {
    render(
      <TooltipProvider delay={0}>
        <Tooltip>
          <TooltipTrigger>Motion target</TooltipTrigger>
          <TooltipContent>Motion label</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )

    fireEvent.focus(screen.getByRole("button", { name: "Motion target" }))
    const popup = (await screen.findByText("Motion label")).closest('[role="tooltip"]')
    expect(popup?.className).toContain("s02-tooltip-in")
    expect(popup?.className).toContain("s02-tooltip-out")
    expect(popup?.className).toContain("motion-reduce:animate-none")

    // The jsdom setup reports prefers-reduced-motion: reduce; open/close must
    // not depend on animation events firing.
    fireEvent.keyDown(document.body, { key: "Escape" })
    await waitFor(() => expect(screen.queryByText("Motion label")).toBeNull())
    expect(screen.getByRole("button", { name: "Motion target" })).toBeTruthy()
  })
})
