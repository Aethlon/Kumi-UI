import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentFinder, type AgentFinderAgent } from "./agent-finder"
import Example from "./examples/agent-finder"

const AGENTS: AgentFinderAgent[] = [
  {
    id: "atlas",
    name: "Atlas",
    calls: [
      { id: "read", name: "read_file", type: "read", size: "4.2 KB", args: "{ path: 'relay.ts' }", result: "128 lines" },
      { id: "edit", name: "edit_file", type: "edit", size: "2.7 KB", args: "{ hunk: 1 }", result: "1 hunk applied" },
    ],
  },
  {
    id: "scout",
    name: "Scout",
    calls: [{ id: "index", name: "index_corpus", type: "index", size: "18 MB", args: "{ chunk: 512 }", result: "1284 chunks" }],
  },
]

describe("agent-finder", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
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

  it("selects a call tile and previews it in Quick Look", () => {
    render(<AgentFinder agents={AGENTS} />)
    const tile = screen.getByRole("button", { name: "edit_file, edit" })
    expect(tile.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(tile)
    expect(tile.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getAllByText("1 hunk applied").length).toBeGreaterThan(0)
  })

  it("walks agent history with back and forward", () => {
    render(<AgentFinder agents={AGENTS} />)
    const back = screen.getByRole("button", { name: "Back" })
    const forward = screen.getByRole("button", { name: "Forward" })
    expect(back.hasAttribute("disabled")).toBe(true)

    fireEvent.click(screen.getByRole("button", { name: /Scout/ }))
    expect(screen.getByRole("button", { name: /Scout/ }).getAttribute("aria-pressed")).toBe("true")
    expect(back.hasAttribute("disabled")).toBe(false)

    fireEvent.click(back)
    expect(screen.getByRole("button", { name: /Atlas/ }).getAttribute("aria-pressed")).toBe("true")

    fireEvent.click(forward)
    expect(screen.getByRole("button", { name: /Scout/ }).getAttribute("aria-pressed")).toBe("true")
  })

  it("stages list entrances and keeps touch targets at 44px", () => {
    const { container } = render(<AgentFinder agents={AGENTS} />)
    expect(container.querySelectorAll(".s02-list-in").length).toBeGreaterThan(0)
    expect(screen.getByRole("button", { name: "Back" }).className).toContain("max-sm:size-11")
    expect(screen.getByRole("button", { name: "read_file, read" }).className).toContain("active:scale-[0.97]")
  })
})
