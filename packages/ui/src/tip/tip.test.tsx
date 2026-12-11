import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { defaultIconPack, IconProvider, type IconPack } from "@kumi/icons"

import { Tip } from "./tip"
import { tipVariants } from "./tip.variants"
import Example from "./examples/tip"

function CustomLightbulbGlyph() {
  return <span data-testid="custom-lightbulb-icon" />
}

const customPack: IconPack = {
  id: "tip-test",
  name: "Tip Test Pack",
  icons: { ...defaultIconPack.icons, lightbulb: CustomLightbulbGlyph },
}

describe("Tip", () => {
  it("renders the brand-tinted callout with title, body and action", () => {
    const { container } = render(
      <Tip title="Shortcut" action={<button type="button">Apply</button>}>
        Press cmd twice
      </Tip>,
    )
    const root = container.querySelector('[data-slot="tip"]')
    expect(root?.className).toContain("border-brand/35")
    expect(root?.className).toContain("bg-brand/10")
    expect(root?.className).toContain("s02-pop-in")
    expect(root?.getAttribute("data-state")).toBe("open")
    expect(screen.getByText("Shortcut")).toBeTruthy()
    expect(screen.getByText("Press cmd twice")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Apply" })).toBeTruthy()
    expect(container.querySelector('[data-slot="tip-icon"]')).toBeTruthy()
  })

  it("resolves the default glyph through the active icon pack", () => {
    render(
      <IconProvider pack={customPack}>
        <Tip title="Shortcut">Press cmd twice</Tip>
      </IconProvider>,
    )
    expect(screen.getByTestId("custom-lightbulb-icon")).toBeTruthy()
  })

  it("dismisses instantly under reduced motion and calls onDismiss", () => {
    const onDismiss = vi.fn()
    render(
      <Tip dismissible onDismiss={onDismiss}>
        Tip body
      </Tip>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss tip" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("Tip body")).toBeNull()
  })

  it("stages the exit before unmounting when motion is allowed", () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia

    vi.useFakeTimers()
    try {
      render(<Tip dismissible>Staged body</Tip>)
      fireEvent.click(screen.getByRole("button", { name: "Dismiss tip" }))
      const root = document.querySelector('[data-slot="tip"]')
      expect(root?.getAttribute("data-state")).toBe("closed")
      expect(root?.className).toContain("s02-pop-out")
      expect(root?.className).toContain("pointer-events-none")
      expect(screen.getByText("Staged body")).toBeTruthy()

      act(() => vi.advanceTimersByTime(320))
      expect(screen.queryByText("Staged body")).toBeNull()
    } finally {
      vi.useRealTimers()
      window.matchMedia = original
    }
  })

  it("gives the dismiss control a 44px touch target", () => {
    render(<Tip dismissible>Tip body</Tip>)
    const button = screen.getByRole("button", { name: "Dismiss tip" })
    expect(button.className).toContain("max-sm:size-11")
  })

  it("exposes token-only variants", () => {
    expect(tipVariants({})).toContain("bg-brand/10")
    expect(tipVariants({ variant: "quiet" })).toContain("text-muted-foreground")
  })
})

describe("TipExample", () => {
  it("toggles the trailing action", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Apply" }))
    expect(screen.getByText(/applied/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "Applied" })).toBeTruthy()
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
  })
})
