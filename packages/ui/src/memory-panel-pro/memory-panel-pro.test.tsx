import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MemoryPanelPro } from "./memory-panel-pro"
import Example from "./examples/memory-panel-pro"

const ITEMS = [
  { id: "m1", text: "Prefers matte surfaces", type: "semantic" as const, importance: 92, tags: ["ui"] },
  { id: "m2", text: "Ran the release check", type: "episodic" as const, importance: 40 },
]

describe("MemoryPanelPro", () => {
  it("search filters entries by text and tag", () => {
    render(<MemoryPanelPro items={ITEMS} />)
    fireEvent.change(screen.getByLabelText("Search memories"), {
      target: { value: "release" },
    })
    expect(screen.getByText("Ran the release check")).toBeTruthy()
    expect(screen.queryByText("Prefers matte surfaces")).toBeNull()
    expect(screen.getByText(/1 \/ 2 MEMORIES/)).toBeTruthy()
  })

  it("type chip filters the list and importance is printed", () => {
    render(<MemoryPanelPro items={ITEMS} />)
    expect(screen.getByText(/IMPORTANCE 92/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /episodic/ }))
    expect(screen.getByText("Ran the release check")).toBeTruthy()
    expect(screen.queryByText("Prefers matte surfaces")).toBeNull()
  })

  it("forget moves a card to the undo tray and undo restores it", () => {
    const onForget = vi.fn()
    const onUndo = vi.fn()
    render(<MemoryPanelPro items={ITEMS} onForget={onForget} onUndo={onUndo} />)
    fireEvent.click(screen.getAllByRole("button", { name: "Forget memory" })[0]!)
    expect(onForget).toHaveBeenCalledWith(expect.objectContaining({ id: "m1" }))
    expect(screen.queryByText("Prefers matte surfaces")).toBeTruthy() // still in undo tray
    fireEvent.click(screen.getByRole("button", { name: /Undo forgetting: Prefers matte surfaces/ }))
    expect(onUndo).toHaveBeenCalledWith(expect.objectContaining({ id: "m1" }))
    expect(screen.getByText(/2 \/ 2 MEMORIES/)).toBeTruthy()
  })

  it("example reports the last action", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Select memory: Operator prefers/ }))
    expect(screen.getByText(/LAST ACTION \/ SELECTED M1/)).toBeTruthy()
  })

  it("stages list and undo-tray entrances with kind-colored chips", () => {
    const { container } = render(<MemoryPanelPro items={ITEMS} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const semanticChip = screen.getByRole("button", { name: /semantic/ })
    expect(semanticChip.querySelector(".bg-rx-sky")).toBeTruthy()

    fireEvent.click(screen.getAllByRole("button", { name: "Forget memory" })[0]!)
    expect(screen.getByText(/Forgotten · 1/).parentElement?.className).toContain("s02-pop-in")
    const undo = screen.getByRole("button", { name: /Undo forgetting/ })
    expect(undo.className).toContain("min-h-11")
    expect(container.innerHTML).toContain("motion-reduce:animate-none")
  })
})
