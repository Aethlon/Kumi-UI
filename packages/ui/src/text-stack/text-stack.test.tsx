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
})
