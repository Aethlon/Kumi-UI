import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LogExport } from "./log-export"
import { logExportVariants } from "./log-export.variants"
import Example from "./examples/log-export"

describe("LogExport", () => {
  it("copies the payload and morphs to Copied", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    const onCopy = vi.fn()
    render(<LogExport text="line one" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy logs" }))
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(writeText).toHaveBeenCalledWith("line one")
    expect(onCopy).toHaveBeenCalledWith("line one")
  })

  it("fires onDownload with text and filename", () => {
    const onDownload = vi.fn()
    render(<LogExport text="line one" filename="worker.log" onDownload={onDownload} />)
    fireEvent.click(screen.getByRole("button", { name: /Download/ }))
    expect(onDownload).toHaveBeenCalledWith("line one", "worker.log")
  })

  it("disables both actions for an empty payload", () => {
    render(<LogExport text="" />)
    expect(screen.getByRole("button", { name: "Copy logs" })).toHaveProperty("disabled", true)
    expect(screen.getByRole("button", { name: /Download/ })).toHaveProperty("disabled", true)
  })

  it("exposes token-only variants", () => {
    expect(logExportVariants({ variant: "boxed" })).toContain("border-border/35")
    expect(logExportVariants({ variant: "default" })).toContain("bg-transparent")
  })
})

describe("LogExportExample", () => {
  it("reports the download filename", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Download/ }))
    expect(screen.getByText(/Download started: worker\.log/)).toBeTruthy()
  })
})
