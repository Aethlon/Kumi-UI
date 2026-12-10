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

  it("stages the format menu, preview swap and copied feedback", async () => {
    const { container } = render(<RunExport />)
    const trigger = screen.getByRole("button", { name: "Open export format menu" })
    expect(trigger.className).toContain("min-h-11")

    fireEvent.click(trigger)
    const menu = await screen.findByRole("menu")
    expect(menu.className).toContain("s02-menu-in")
    expect(menu.className).toContain("overscroll-contain")

    fireEvent.click(screen.getByRole("menuitem", { name: /Export as JSON/ }))
    expect(container.querySelector("pre")?.className).toContain("s02-reveal")
    expect(container.querySelector("pre")?.className).toContain("overscroll-contain")
    expect(await screen.findByText("COPIED")).toBeTruthy()
    expect(screen.getByText("COPIED").className).toContain("s02-pop-in")
    expect(screen.getByText("COPIED").className).toContain("text-rx-emerald")
    expect(screen.getByText("COPIED").className).toContain("motion-reduce:animate-none")
  })

  it("supports the quiet variant and example readout follows export", () => {
    expect(runExportVariants({ variant: "quiet" })).toContain("bg-transparent")
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open export format menu" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Export as JSON/ }))
    expect(screen.getByText(/LAST EXPORT \/ json/i)).toBeTruthy()
  })
})
