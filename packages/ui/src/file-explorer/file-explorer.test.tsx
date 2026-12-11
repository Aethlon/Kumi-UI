/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FileExplorer, type FileNode } from "./file-explorer"
import Example from "./examples/file-explorer"

const Story = () => <Example />

const TREE: FileNode[] = [
  {
    name: "src",
    type: "folder",
    children: [
      { name: "App.tsx", type: "file" },
      { name: "index.css", type: "file" },
    ],
  },
  { name: "package.json", type: "file" },
]

describe("file-explorer", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("applies press polish and 44px rows", () => {
    render(<FileExplorer tree={TREE} defaultExpanded={["src"]} />)
    const row = screen.getByRole("button", { name: /App\.tsx/ })
    expect(row.className).toContain("active:scale-[0.98]")
    expect(row.className).toContain("duration-[120ms]")
    expect(row.className).toContain("min-h-11")
  })

  it("fires onLongPress after a 500ms hold and swallows the following click", () => {
    vi.useFakeTimers()
    const onLongPress = vi.fn()
    const onSelect = vi.fn()
    render(
      <FileExplorer tree={TREE} defaultExpanded={["src"]} onLongPress={onLongPress} onSelect={onSelect} />,
    )
    const row = screen.getByRole("button", { name: /App\.tsx/ })
    fireEvent.pointerDown(row, { button: 0, clientX: 10, clientY: 10 })
    expect(row.getAttribute("data-holding")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onLongPress).toHaveBeenCalledWith("src/App.tsx", expect.objectContaining({ name: "App.tsx" }))
    fireEvent.click(row)
    expect(onSelect).not.toHaveBeenCalled()
  })

  it("cancels the long press when the pointer drifts past tolerance", () => {
    vi.useFakeTimers()
    const onLongPress = vi.fn()
    render(<FileExplorer tree={TREE} defaultExpanded={["src"]} onLongPress={onLongPress} />)
    const row = screen.getByRole("button", { name: /App\.tsx/ })
    fireEvent.pointerDown(row, { button: 0, clientX: 10, clientY: 10 })
    fireEvent.pointerMove(row, { clientX: 30, clientY: 10 })
    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(onLongPress).not.toHaveBeenCalled()
    expect(row.getAttribute("data-holding")).toBeNull()
  })

  it("reveals the long-press action from the keyboard (Shift+F10)", () => {
    const onLongPress = vi.fn()
    render(<FileExplorer tree={TREE} defaultExpanded={["src"]} onLongPress={onLongPress} />)
    const row = screen.getByRole("button", { name: /index\.css/ })
    fireEvent.keyDown(row, { key: "F10", shiftKey: true })
    expect(onLongPress).toHaveBeenCalledWith("src/index.css", expect.objectContaining({ name: "index.css" }))
  })

  it("stages folder reveals with grid rows 0fr -> 1fr and hides collapsed rows", () => {
    const { container } = render(<FileExplorer tree={TREE} />)
    const hasRow = (template: string) =>
      [...container.querySelectorAll('[role="group"]')].some((group) =>
        group.className.includes(template),
      )
    expect(hasRow("[grid-template-rows:0fr]")).toBe(true)
    // Collapsed groups stay mounted for the exit tween but are inert
    // (removed from tab order / pointer input in browsers).
    expect(
      [...container.querySelectorAll('[role="group"]')].some((group) => group.hasAttribute("inert")),
    ).toBe(true)

    fireEvent.click(screen.getByRole("button", { name: /^src/ }))
    expect(hasRow("[grid-template-rows:1fr]")).toBe(true)
    expect(screen.getByRole("button", { name: /App\.tsx/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /^src/ }).getAttribute("aria-expanded")).toBe("true")
  })

  it("still selects and expands on a normal click", () => {
    const onSelect = vi.fn()
    render(<FileExplorer tree={TREE} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /^src/ }))
    expect(onSelect).toHaveBeenCalledWith("src", expect.objectContaining({ name: "src" }))
    expect(screen.getByRole("button", { name: /App\.tsx/ })).toBeTruthy()
  })
})
