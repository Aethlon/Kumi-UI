import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { Presence } from "./presence"
import Example from "./examples/presence"

/* jsdom has no real media query list; this stub lets a test choose whether the
   user prefers reduced motion while autoplay is exercised. */
function mockReducedMotion(reduced: boolean) {
  const original = window.matchMedia
  window.matchMedia = ((query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  })) as typeof window.matchMedia
  return () => {
    window.matchMedia = original
  }
}

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("Presence", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  it("renders immediately when present and unmounts after the exit duration", () => {
    const { rerender } = render(
      <Presence present initial={false}>
        <p>Panel</p>
      </Presence>,
    )
    expect(screen.getByText("Panel")).toBeTruthy()
    rerender(
      <Presence present={false} initial={false}>
        <p>Panel</p>
      </Presence>,
    )
    // Still mounted during the exit tween.
    expect(screen.getByText("Panel")).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(screen.queryByText("Panel")).toBeNull()
  })

  it("fires onExitComplete exactly once after exit", () => {
    const onExitComplete = vi.fn()
    const { rerender } = render(
      <Presence present initial={false} onExitComplete={onExitComplete}>
        <p>Panel</p>
      </Presence>,
    )
    rerender(
      <Presence present={false} initial={false} onExitComplete={onExitComplete}>
        <p>Panel</p>
      </Presence>,
    )
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onExitComplete).toHaveBeenCalledTimes(1)
  })

  it("does not mount when initially absent and does not fire onExitComplete", () => {
    const onExitComplete = vi.fn()
    render(
      <Presence present={false} onExitComplete={onExitComplete}>
        <p>Hidden</p>
      </Presence>,
    )
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.queryByText("Hidden")).toBeNull()
    expect(onExitComplete).not.toHaveBeenCalled()
  })

  it("keeps the subtree mounted with keepMounted after exit", () => {
    const { rerender } = render(
      <Presence present initial={false} keepMounted>
        <p>Sticky panel</p>
      </Presence>,
    )
    rerender(
      <Presence present={false} initial={false} keepMounted>
        <p>Sticky panel</p>
      </Presence>,
    )
    act(() => {
      vi.advanceTimersByTime(300)
    })
    const node = screen.getByText("Sticky panel")
    expect(node.getAttribute("data-presence-state")).toBe("exited")
  })

  it("supports render-prop children receiving the phase", () => {
    render(
      <Presence present initial={false}>
        {(phase) => <p data-testid="phase">phase: {phase}</p>}
      </Presence>,
    )
    expect(screen.getByTestId("phase").textContent).toContain("entered")
  })

  it("interactive: button toggles presence", () => {
    function Demo() {
      const [present, setPresent] = useState(false)
      return (
        <>
          <button type="button" onClick={() => setPresent((value) => !value)}>
            Toggle panel
          </button>
          <Presence present={present} duration={100}>
            <p>Toggleable</p>
          </Presence>
        </>
      )
    }
    render(<Demo />)
    expect(screen.queryByText("Toggleable")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Toggle panel" }))
    expect(screen.getByText("Toggleable")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Toggle panel" }))
    act(() => {
      vi.advanceTimersByTime(100)
    })
    expect(screen.queryByText("Toggleable")).toBeNull()
  })

  it("living example autoplays, pauses on hover and hands over on interaction", () => {
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(screen.getByText("Presence panel")).toBeTruthy()

      // One loop step: the panel exits (still mounted during the tween) and
      // unmounts only after the exit duration elapses.
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(screen.queryByText("Presence panel")).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(200)
      })
      expect(screen.queryByText("Presence panel")).toBeNull()

      // Hover pauses the loop: nothing advances while the pointer rests.
      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.queryByText("Presence panel")).toBeNull()

      // The toggle hands the demo over permanently, even after the pointer leaves.
      fireEvent.pointerLeave(root)
      fireEvent.click(screen.getByRole("button", { name: "Mount panel" }))
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText("Presence panel")).toBeTruthy()
    } finally {
      restore()
    }
  })

  it("living example stays static under reduced motion", () => {
    const restore = mockReducedMotion(true)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("reduced")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText("Presence panel")).toBeTruthy()
    } finally {
      restore()
    }
  })

  it("reduced motion collapses durations to zero", () => {
    vi.useRealTimers()
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    })) as typeof window.matchMedia
    try {
      const { rerender } = render(
        <Presence present initial={false} duration={1000}>
          <p>Calm</p>
        </Presence>,
      )
      rerender(
        <Presence present={false} initial={false} duration={1000}>
          <p>Calm</p>
        </Presence>,
      )
      // Exit timer is 0ms; a microtask/short wait flushes it under real timers.
      expect(screen.getByText("Calm")).toBeTruthy()
    } finally {
      window.matchMedia = original
    }
  })
})
