import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TextStack } from "./text-stack"
import { textStackTitleVariants, textStackVariants } from "./text-stack.variants"
import Example from "./examples/text-stack"

describe("TextStack", () => {
  it("renders title, subtitle, dotmatrix meta and trailing", () => {
    const { container } = render(
      <TextStack
        title="Nightly eval"
        subtitle="Passing with flags"
        meta="08:42 - 98%"
        trailing={<span>TRAIL</span>}
      />,
    )
    expect(container.querySelector('[data-slot="text-stack-title"]')?.textContent).toBe("Nightly eval")
    expect(container.querySelector('[data-slot="text-stack-subtitle"]')?.textContent).toBe("Passing with flags")
    const meta = container.querySelector('[data-slot="text-stack-meta"]')
    expect(meta?.textContent).toContain("08:42")
    expect(meta?.className).toContain("font-dotmatrix")
    expect(screen.getByText("TRAIL")).toBeTruthy()
  })

  it("splits the title into aria-hidden words while keeping the final text as the name", () => {
    const { container } = render(<TextStack title="Nightly eval" />)
    const title = container.querySelector('[data-slot="text-stack-title"]')
    expect(title?.getAttribute("aria-label")).toBe("Nightly eval")
    expect(title?.getAttribute("title")).toBe("Nightly eval")
    const words = container.querySelector('[data-slot="text-stack-words"]')
    expect(words?.getAttribute("aria-hidden")).toBe("true")
    expect(words?.getAttribute("data-word-count")).toBe("2")
    expect(container.querySelectorAll('[data-slot="text-stack-word"]').length).toBe(2)
  })

  it("renders the word reveal statically under reduced motion (jsdom stub)", () => {
    const { container } = render(<TextStack title="Nightly eval" meta="08:42" />)
    const root = container.querySelector('[data-slot="text-stack"]')
    expect(root?.getAttribute("data-motion")).toBe("static")
    expect(
      container.querySelector('[data-slot="text-stack-words"]')?.getAttribute("data-motion"),
    ).toBe("static")
    expect(
      container.querySelector('[data-slot="text-stack-word"]')?.className,
    ).toContain("inline-block")
  })

  it("re-splits when the title changes", () => {
    const { container, rerender } = render(<TextStack title="Run A" />)
    expect(container.querySelectorAll('[data-slot="text-stack-word"]').length).toBe(2)
    rerender(<TextStack title="Run A relay-07" />)
    expect(container.querySelectorAll('[data-slot="text-stack-word"]').length).toBe(3)
    expect(container.querySelector('[data-slot="text-stack-words"]')?.textContent).toBe("Run A relay-07")
  })

  it("aligns center and truncates the title", () => {
    const { container } = render(
      <TextStack align="center" title="A very long title that truncates" />,
    )
    const root = container.querySelector('[data-slot="text-stack"]')
    expect(root?.className).toContain("items-center")
    expect(container.querySelector('[data-slot="text-stack-title"]')?.className).toContain("truncate")
  })

  it("exposes token-only variants", () => {
    expect(textStackVariants({})).toContain("flex-col")
    expect(textStackTitleVariants({ size: "lg" })).toContain("text-base")
    expect(textStackTitleVariants({})).toContain("font-normal")
  })
})

describe("TextStackExample", () => {
  it("switches alignment and toggles meta", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "center" }))
    expect(screen.getByText(/Align center/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Meta on/ }))
    expect(screen.getByText(/meta off/)).toBeTruthy()
  })

  it("hands its loop over once the user interacts", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-example='text-stack']")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "center" }))
    expect(
      container.querySelector("[data-example='text-stack']")?.getAttribute("data-handover"),
    ).toBe("true")
  })
})
