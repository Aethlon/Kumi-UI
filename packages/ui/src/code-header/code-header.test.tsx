import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CodeHeader } from "./code-header"
import Example from "./examples/code-header"

describe("CodeHeader", () => {
  it("renders filename, path and language badge", () => {
    const { container } = render(<CodeHeader filename="theme.ts" path="src/theme/" language="TypeScript" />)
    expect(container.querySelector('[data-slot="code-header"]')).toBeTruthy()
    expect(screen.getByText("theme.ts")).toBeTruthy()
    expect(screen.getByText("src/theme/")).toBeTruthy()
    expect(screen.getByText("TypeScript")).toBeTruthy()
  })

  it("flips the copy button and reports the code", async () => {
    const onCopy = vi.fn()
    render(<CodeHeader filename="a.ts" code="export const a = 1" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(document.querySelector('[data-slot="code-header"]')?.getAttribute("data-copied")).toBe("true")
    expect(onCopy).toHaveBeenCalledWith("export const a = 1")
    expect(screen.getByRole("button", { name: "Copied" }).className).toContain("min-h-11")
  })

  it("renders custom actions", () => {
    render(
      <CodeHeader filename="a.ts" actions={<button type="button">Run</button>} badge={<span>saved</span>} />,
    )
    expect(screen.getByRole("button", { name: "Run" })).toBeTruthy()
    expect(screen.getByText("saved")).toBeTruthy()
  })

  it("omits the copy button when no code or handler is given", () => {
    render(<CodeHeader filename="a.ts" />)
    expect(screen.queryByRole("button", { name: "Copy code" })).toBeNull()
  })

  it("renders the living example at its initial file", () => {
    render(<Example />)
    expect(screen.getByText("theme.ts")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Copy code" })).toBeTruthy()
  })
})
