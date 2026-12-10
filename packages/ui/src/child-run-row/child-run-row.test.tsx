import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ChildRunRow } from "./child-run-row"
import { childRunRowVariants } from "./child-run-row.variants"
import Example from "./examples/child-run-row"

describe("ChildRunRow", () => {
  it("renders a nested run with status, run id and progress", () => {
    render(
      <ul>
        <ChildRunRow name="Builder" task="Rewrite panels" status="running" depth={2} runId="A101" progress={62} />
      </ul>,
    )
    expect(screen.getByText("Rewrite panels")).toBeTruthy()
    expect(screen.getByText("#A101")).toBeTruthy()
    expect(screen.getByText("62%")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
  })

  it("indents by depth and clamps depth to 6", () => {
    const { container } = render(
      <ul>
        <ChildRunRow name="Deep" status="idle" depth={9} />
      </ul>,
    )
    const row = container.querySelector('[data-slot="child-run-row"]')
    expect(row?.getAttribute("data-depth")).toBe("6")
    expect((row as HTMLElement).style.marginInlineStart).toBe("7.5rem")
  })

  it("fires onOpen from the open button", () => {
    const onOpen = vi.fn()
    render(
      <ul>
        <ChildRunRow name="Builder" status="running" onOpen={onOpen} />
      </ul>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Open Builder run" }))
    expect(onOpen).toHaveBeenCalledTimes(1)
  })

  it("supports the quiet variant", () => {
    expect(childRunRowVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("example opens a nested run by name", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open migrator run" }))
    expect(screen.getByText(/OPENED \/ MIGRATOR/)).toBeTruthy()
  })

  it("grows the progress meter and staggers by depth", () => {
    const { container } = render(
      <ul>
        <ChildRunRow name="Builder" status="running" depth={2} progress={62} />
      </ul>,
    )
    const meter = container.querySelector('[data-slot="child-run-progress"]') as HTMLElement
    expect(meter.dataset.ready).toBe("true")
    const fill = meter.firstElementChild as HTMLElement
    expect(fill.style.width).toBe("62%")
    expect(fill.className).toContain("transition-[width]")
    expect(fill.className).toContain("motion-reduce:transition-none")

    const row = container.querySelector('[data-slot="child-run-row"]') as HTMLElement
    expect(row.style.animationDelay).toBe("80ms")
    expect(row.className).toContain("s02-reveal")
  })

  it("keeps the open control a 44px touch target", () => {
    render(
      <ul>
        <ChildRunRow name="Builder" status="running" onOpen={() => {}} />
      </ul>,
    )
    expect(screen.getByRole("button", { name: "Open Builder run" }).className).toContain("size-11")
  })
})
