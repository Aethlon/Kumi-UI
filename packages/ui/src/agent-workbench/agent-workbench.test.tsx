import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentWorkbench } from "./agent-workbench"

const BASE = {
  requester: { name: "Maya Chen", detail: "RUN #A013F" },
  agent: { name: "Coder", role: "Implementation" },
  files: ["checkout/retry.ts"],
  tools: [{ name: "search_code", status: "done" as const }],
  output: { title: "Patch ready", meta: "2 FILES" },
}

describe("agent-workbench", () => {
  it("renders the three columns with their counts", () => {
    const { container } = render(<AgentWorkbench {...BASE} />)
    expect(container.querySelector('[data-slot="agent-workbench"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: /Given/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Tools/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Output/ })).toBeTruthy()
    expect(screen.getByText("Patch ready")).toBeTruthy()
  })

  it("moves the active column on click and reports it", () => {
    const seen: string[] = []
    render(<AgentWorkbench {...BASE} onStepChange={(step) => seen.push(step)} />)
    const output = screen.getByRole("button", { name: /Output/ })
    expect(output.getAttribute("aria-pressed")).toBe("false")

    fireEvent.click(output)

    expect(seen).toEqual(["output"])
    expect(output.getAttribute("aria-pressed")).toBe("true")
    expect(output.getAttribute("data-active")).toBe("true")
  })

  it("keeps the chips and output in motion-safe entrance states", () => {
    const { container } = render(<AgentWorkbench {...BASE} />)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(container.querySelector(".s02-pop-in")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Tools/ }).className).toContain("min-h-11")
  })
})
