import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RunExport } from "./run-export"
import { runExportVariants } from "./run-export.variants"
import Example from "./examples/run-export"

describe("RunExport", () => {
  it("previews CSV by default and switches to JSON from the menu", () => {
    const onExport = vi.fn()
    render(<RunExport runId="RUN-7" onExport={onExport} />)
    expect(screen.getByText(/run,step,status,seconds/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Open export format menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Export as JSON/ }))
    expect(onExport).toHaveBeenCalledWith("json", expect.stringContaining('"run": "RUN-7"'))
    expect(screen.getByText(/"exportedFrom"/)).toBeTruthy()
  })

  it("copies on export by default and shows Copied feedback", async () => {
    const onCopy = vi.fn()
    render(<RunExport onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Open export format menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Export as CSV/ }))
    expect(onCopy).toHaveBeenCalledWith("csv", expect.stringContaining("RUN-0420"))
    expect(await screen.findByText("COPIED")).toBeTruthy()
  })

  it("unchecking copy makes the menu preview-only", () => {
    const onCopy = vi.fn()
    render(<RunExport onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "Copy payload on export" }))
    expect(screen.getByText("PREVIEW ONLY")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Open export format menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Export as JSON/ }))
    expect(onCopy).not.toHaveBeenCalled()
  })

  it("supports the quiet variant and example readout follows export", () => {
    expect(runExportVariants({ variant: "quiet" })).toContain("bg-transparent")
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open export format menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Export as JSON/ }))
    expect(screen.getByText(/LAST EXPORT \/ json/i)).toBeTruthy()
  })
})
