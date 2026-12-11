import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PatchViewer } from "./patch-viewer"
import Example from "./examples/patch-viewer"

const PATCH = [
  "diff --git a/src/theme.ts b/src/theme.ts",
  "index 111..222 100644",
  "--- a/src/theme.ts",
  "+++ b/src/theme.ts",
  "@@ -1,1 +1,2 @@",
  '-export const font = "instrument-sans"',
  '+export const font = "inter"',
  '+export const telemetry = "openmono"',
].join("\n")

describe("PatchViewer", () => {
  it("renders patch lines with file and change counts", () => {
    const { container } = render(<PatchViewer patch={PATCH} title="theme patch" />)
    expect(container.querySelector('[data-slot="patch-viewer"]')).toBeTruthy()
    expect(screen.getByText("theme patch")).toBeTruthy()
    expect(screen.getByText("1 file · +2 −1")).toBeTruthy()
    expect(screen.getByText("Ready")).toBeTruthy()
    expect(container.querySelector('[data-kind="add"]')).toBeTruthy()
    expect(container.querySelector('[data-kind="meta"]')).toBeTruthy()
  })

  it("moves ready → applied when onApply resolves", async () => {
    const onApply = vi.fn(async () => {})
    render(<PatchViewer patch={PATCH} onApply={onApply} />)
    fireEvent.click(screen.getByRole("button", { name: "Apply patch" }))
    expect(await screen.findByText("Patch is live.")).toBeTruthy()
    expect(onApply).toHaveBeenCalledOnce()
    expect(screen.getByRole("button", { name: "Applied" })).toHaveProperty("disabled", true)
  })

  it("moves ready → failed → retry when onApply rejects", async () => {
    const onApply = vi.fn(async () => {
      throw new Error("conflict")
    })
    render(<PatchViewer patch={PATCH} onApply={onApply} />)
    fireEvent.click(screen.getByRole("button", { name: "Apply patch" }))
    expect(await screen.findByText("Patch did not apply cleanly.")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Retry apply" })).toBeTruthy()
  })

  it("respects a controlled applied status", () => {
    render(<PatchViewer patch={PATCH} status="applied" />)
    expect(screen.getByRole("button", { name: "Applied" })).toHaveProperty("disabled", true)
  })

  it("tweens the status badge when the status changes", async () => {
    const onApply = vi.fn(async () => {})
    const { container } = render(<PatchViewer patch={PATCH} onApply={onApply} />)
    fireEvent.click(screen.getByRole("button", { name: "Apply patch" }))
    expect(await screen.findByText("Patch is live.")).toBeTruthy()
    expect(container.querySelector('[data-slot="patch-viewer"]')?.getAttribute("data-status")).toBe("applied")
    expect(container.querySelector('[data-slot="badge"] .s02-pop-in')).toBeTruthy()
  })
})

describe("PatchViewerExample", () => {
  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByRole("button", { name: "Apply patch" })).toBeTruthy()
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
