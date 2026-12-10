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
})
