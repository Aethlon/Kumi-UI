/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Button } from "@kumi/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu"
import Example from "./examples/dropdown-menu"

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

describe("dropdown-menu", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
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

describe("DropdownMenu interaction", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("opens with 44px data-highlighted items and staged menu motion", () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Deploy</DropdownMenuItem>
          <DropdownMenuItem variant="destructive">Delete relay</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    )
    fireEvent.click(screen.getByRole("button", { name: /Actions/i }))
    const item = screen.getByRole("menuitem", { name: /Deploy/i })
    expect(item.className).toContain("min-h-11")
    expect(item.className).toContain("data-highlighted:bg-accent")
    expect(item.className).toContain("data-highlighted:translate-x-0.5")
    expect(item.className).toContain("duration-150")
    const popup = item.closest('[data-slot="dropdown-menu-content"]')
    expect(popup?.className).toContain("data-open:s02-menu-in")
    expect(popup?.className).toContain("data-closed:s02-menu-out")
    expect(popup?.className).toContain("max-w-[calc(100vw-1.5rem)]")
  })

  it("fires item clicks", () => {
    const onClick = vi.fn()
    render(
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={onClick}>Deploy</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    )
    fireEvent.click(screen.getByRole("button", { name: /Actions/i }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Deploy/i }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("living example cycles the readiness readout every 2.6s", () => {
    vi.useFakeTimers()
    const motionSpy = motionEnabled()
    render(<Example />)
    motionSpy.mockRestore()
    expect(screen.getByText(/READY \/ OPEN ACTIONS/)).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText(/DEPLOY QUEUED \/ OPEN ACTIONS/)).toBeTruthy()
  })
})
