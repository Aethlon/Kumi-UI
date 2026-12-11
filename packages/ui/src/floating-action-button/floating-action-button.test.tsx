/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FloatingActionButton } from "./floating-action-button"
import Example from "./examples/floating-action-button"

const Story = () => <Example />

const ACTIONS = [
  { id: "new", label: "New run", icon: <span>N</span> },
  { id: "note", label: "Quick note", icon: <span>Q</span> },
]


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

describe("floating-action-button", () => {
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

describe("FloatingActionButton interaction", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("fans out on click with expanded state, then closes on action click", () => {
    const onClick = vi.fn()
    render(
      <FloatingActionButton
        label="Create"
        actions={[{ ...ACTIONS[0]!, onClick }, ACTIONS[1]!]}
      />,
    )
    const trigger = screen.getByRole("button", { name: "Create" })
    expect(trigger.getAttribute("aria-expanded")).toBe("false")

    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    const root = trigger.closest('[data-slot="floating-action-button"]')!
    expect(root.getAttribute("data-open")).toBe("true")
    expect(root.querySelector('[data-state="open"]')).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "New run" }))
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
  })

  it("keeps a safe-area offset and eased opacity/transform fan-out", () => {
    const { container } = render(<FloatingActionButton actions={ACTIONS} />)
    const root = container.querySelector('[data-slot="floating-action-button"]')!
    expect(root.className).toContain("env(safe-area-inset-bottom)")
    const row = root.querySelector('[data-state="closed"] > div')!
    expect(row.className).toContain("transition-[opacity,transform]")
    expect(row.className).toContain("ease-[var(--ease-smooth)]")
    const main = screen.getByRole("button", { name: "Quick actions" })
    expect(main.className).toContain("size-14")
    expect(main.className).toContain("focus-visible:ring-3")
  })

  it("honors a controlled open state", () => {
    render(<FloatingActionButton actions={ACTIONS} open />)
    const trigger = screen.getByRole("button", { name: /Close Quick actions/i })
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
  })

  it("living example fans the stack open every 2.6s", () => {
    vi.useFakeTimers()
    const motionSpy = motionEnabled()
    render(<Example />)
    motionSpy.mockRestore()
    expect(screen.getByText(/STATE \/ CLOSED/)).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText(/STATE \/ OPEN/)).toBeTruthy()
  })
})
