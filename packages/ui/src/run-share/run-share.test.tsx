import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunShare } from "./run-share"
import { runShareVariants } from "./run-share.variants"
import Example from "./examples/run-share"

describe("RunShare", () => {
  it("flips to Copied and reports the url", async () => {
    const onCopy = vi.fn()
    render(<RunShare url="https://example.test/r/1" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy link" }))
    expect(onCopy).toHaveBeenCalledWith("https://example.test/r/1")
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(screen.getByText("LINK COPIED TO CLIPBOARD")).toBeTruthy()
  })

  it("shows the url in a read-only field", () => {
    render(<RunShare url="https://example.test/r/2" />)
    const field = screen.getByLabelText("Shareable run link") as HTMLInputElement
    expect(field.value).toBe("https://example.test/r/2")
    expect(field.readOnly).toBe(true)
  })

  it("supports the inset variant", () => {
    expect(runShareVariants({ variant: "inset" })).toContain("bg-muted/35")
    render(<RunShare variant="quiet" />)
    expect(screen.getByRole("button", { name: "Copy link" })).toBeTruthy()
  })

  it("example switching runs updates the link and copy count", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Run 0417" }))
    expect((screen.getByLabelText("Shareable run link") as HTMLInputElement).value).toContain("RUN-0417")
    fireEvent.click(screen.getByRole("button", { name: "Copy link" }))
    expect(screen.getByText(/COPIES \/ 1/)).toBeTruthy()
  })

  it("marks the copied state for a tweened footnote and icon swap", async () => {
    const { container } = render(<RunShare url="https://example.test/r/3" />)
    const section = container.querySelector('[data-slot="run-share"]') as HTMLElement
    expect(section.getAttribute("data-copied")).toBe("false")

    fireEvent.click(screen.getByRole("button", { name: "Copy link" }))

    expect(section.getAttribute("data-copied")).toBe("true")
    expect(section.className).toContain("data-[copied=true]:border-rx-emerald/35")
    const copied = await screen.findByRole("button", { name: "Copied" })
    expect(copied.querySelector("svg")?.getAttribute("class")).toContain("motion-safe:animate")
    expect(screen.getByText("LINK COPIED TO CLIPBOARD").className).toContain("motion-safe:animate")
  })
})
