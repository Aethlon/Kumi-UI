import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PatchView } from "./patch-view"

const PATCH = ["diff --git a/src/a.ts b/src/a.ts", "-old", "+new"].join("\n")

describe("PatchView", () => {
  it("renders patch lines in mono and the filename header", () => {
    const { container } = render(<PatchView patch={PATCH} filename="a.patch" />)
    expect(screen.getByText("a.patch")).toBeTruthy()
    expect(screen.getByText("diff --git a/src/a.ts b/src/a.ts")).toBeTruthy()
    expect(screen.getByText("-old")).toBeTruthy()
    expect(screen.getByText("+new")).toBeTruthy()
    expect(container.querySelector('[data-slot="patch-view"]')).toBeTruthy()
  })

  it("copies the patch and reports via onCopy when Copy is clicked", async () => {
    const onCopy = vi.fn()
    render(<PatchView patch={PATCH} onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: /Copy patch/ }))
    expect(await screen.findByRole("button", { name: /Copied/ })).toBeTruthy()
    expect(onCopy).toHaveBeenCalledWith(PATCH)
  })

  it("stages the copy confirmation and scrolls the patch internally", async () => {
    const { container } = render(<PatchView patch={PATCH} filename="a.patch" />)
    expect(container.querySelector("pre")?.className).toContain("s02-list-in")
    expect(container.querySelector(".max-h-80")?.className).toContain("overscroll-contain")
    expect(screen.getByRole("button", { name: /Copy patch/ }).className).toContain("max-sm:min-h-11")
    fireEvent.click(screen.getByRole("button", { name: /Copy patch/ }))
    await screen.findByRole("button", { name: /Copied/ })
    expect(container.querySelector('[data-slot="patch-view"]')?.hasAttribute("data-copied")).toBe(true)
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
  })
})
