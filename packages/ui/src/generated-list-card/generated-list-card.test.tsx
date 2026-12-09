import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GeneratedListCard } from "./generated-list-card"
import Example from "./examples/generated-list-card"

const ITEMS = [
  { id: "a", label: "Alpha task", detail: "1 min" },
  { id: "b", label: "Beta task" },
]

describe("GeneratedListCard", () => {
  it("renders header badge, item count, rows and footer token meta", () => {
    render(
      <GeneratedListCard
        title="Demo list"
        items={ITEMS}
        model="Kumi-1"
        tokens={386}
        latencyMs={940}
        generation={1}
      />,
    )
    expect(screen.getByText("Generated")).toBeTruthy()
    expect(screen.getByText("2 ITEMS")).toBeTruthy()
    expect(screen.getByText("Alpha task")).toBeTruthy()
    expect(screen.getByText("Beta task")).toBeTruthy()
    expect(screen.getByText(/386 TOKENS/)).toBeTruthy()
    expect(screen.getByText(/RUN 1/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "Copy all" })).toBeTruthy()
  })

  it("toggles a row checkbox (uncontrolled) and reports the next ids", () => {
    const onCheckedChange = vi.fn()
    render(<GeneratedListCard items={ITEMS} defaultCheckedIds={["a"]} onCheckedChange={onCheckedChange} />)
    const boxB = screen.getByRole("checkbox", { name: "Select Beta task" })
    expect(boxB.getAttribute("aria-checked")).toBe("false")
    fireEvent.click(boxB)
    expect(onCheckedChange).toHaveBeenCalledWith(expect.objectContaining({ id: "b" }), true, ["a", "b"])
    expect(screen.getByRole("checkbox", { name: "Select Beta task" }).getAttribute("aria-checked")).toBe(
      "true",
    )
    expect(screen.getByText(/2\/2/)).toBeTruthy()
  })

  it("reports copy-all labels (checked first) and flips to Copied", () => {
    const onCopyAll = vi.fn()
    render(<GeneratedListCard items={ITEMS} defaultCheckedIds={["b"]} onCopyAll={onCopyAll} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy all" }))
    expect(onCopyAll).toHaveBeenCalledWith(["Beta task"])
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy()
  })

  it("regenerates to the next item set in the example", () => {
    render(<Example />)
    expect(screen.getByText("Passport and documents")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Regenerate/ }))
    expect(screen.queryByText("Passport and documents")).toBeNull()
    expect(screen.getByText("Draft hero copy")).toBeTruthy()
    expect(screen.getByText(/512 TOKENS/)).toBeTruthy()
  })

  it("shows the empty state", () => {
    render(<GeneratedListCard items={[]} emptyLabel="Nothing here yet" />)
    expect(screen.getByText("Nothing here yet")).toBeTruthy()
    expect(screen.getByText("0 ITEMS")).toBeTruthy()
  })

  it("renders its canonical example with a data-slot", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="generated-list-card"]')).toBeTruthy()
    expect(container.querySelectorAll("[data-generated-item]").length).toBe(4)
  })
})
