import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Button, buttonVariants } from "./button"

afterEach(cleanup)

describe("Button", () => {
  it("renders its children as an accessible button", () => {
    render(<Button>Save changes</Button>)

    const button = screen.getByRole("button", { name: "Save changes" })

    expect(button.tagName).toBe("BUTTON")
    expect(button.textContent).toBe("Save changes")
  })

  it("fires onClick when clicked", () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Run</Button>)

    fireEvent.click(screen.getByRole("button", { name: "Run" }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("blocks clicks while disabled", () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Run
      </Button>
    )

    const button = screen.getByRole("button", { name: "Run" }) as HTMLButtonElement
    expect(button.disabled).toBe(true)

    fireEvent.click(button)

    expect(button.disabled).toBe(true)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("buttonVariants({ variant: 'ghost', size: 'xs' }) returns ghost + scale-free classes", () => {
    const classes = buttonVariants({ variant: "ghost", size: "xs" })

    expect(typeof classes).toBe("string")
    for (const className of [
      "text-muted-foreground",
      "hover:bg-muted",
      "hover:scale-100",
      "active:scale-100",
      "h-6",
      "text-xs",
    ]) {
      expect(classes).toContain(className)
    }
  })

  it("exposes loading semantics as disabled + aria-busy (no `loading` prop exists)", () => {
    // Kumi's Button wraps Base UI's Button, which has no `loading` prop.
    // Loading state is expressed by the consumer as `disabled` + `aria-busy`,
    // so assert that those attributes pass through without crashing.
    render(
      <Button disabled aria-busy="true">
        Saving...
      </Button>
    )

    const button = screen.getByRole("button", { name: "Saving..." })

    expect(button.getAttribute("aria-busy")).toBe("true")
    expect((button as HTMLButtonElement).disabled).toBe(true)
  })
})
