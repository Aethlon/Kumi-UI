/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "./context-menu"
import Example from "./examples/context-menu"

const Story = () => <Example />


/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts);
   this lets a living-example test observe the motion-allowed loop without
   touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

describe("context-menu", () => {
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

describe("ContextMenu interaction", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("opens on context press with 44px highlighted items and staged motion classes", () => {
    render(
      <ContextMenu>
        <ContextMenuTrigger tabIndex={0} className="flex h-24 items-center justify-center">
          Surface
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Deploy relay</ContextMenuItem>
          <ContextMenuItem variant="destructive">Delete relay</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    )
    fireEvent.contextMenu(screen.getByText("Surface"))
    const item = screen.getByRole("menuitem", { name: /Deploy relay/i })
    expect(item.className).toContain("min-h-11")
    expect(item.className).toContain("data-highlighted:bg-accent")
    expect(item.className).toContain("hover:bg-accent/80")
    expect(item.className).toContain("duration-150")
    const popup = item.closest('[data-slot="context-menu-content"]')
    expect(popup?.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(popup?.className).toContain("data-open:s02-menu-in")
    expect(popup?.className).toContain("data-closed:s02-menu-out")
  })

  it("living example cycles the readiness readout every 2.6s", () => {
    vi.useFakeTimers()
    const motionSpy = motionEnabled()
    render(<Example />)
    motionSpy.mockRestore()
    expect(screen.getByText(/READY \/ RIGHT-CLICK THE SURFACE/)).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText(/READY \/ OR PRESS SHIFT\+F10/)).toBeTruthy()
  })

  it("example trigger is keyboard-focusable with a visible focus ring", () => {
    const { container } = render(<Example />)
    const trigger = container.querySelector('[data-slot="context-menu-trigger"]')!
    expect(trigger.className).toContain("focus-visible:ring-3")
    expect(trigger.getAttribute("tabindex")).toBe("0")
    expect(screen.getByText(/OR FOCUS \+ SHIFT\+F10/)).toBeTruthy()
  })
})
