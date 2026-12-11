/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ProjectCard } from "./project-card"
import Example from "./examples/project-card"

const Story = () => <Example />

const SUBTASKS = [
  { label: "Discovery interviews", done: true },
  { label: "Beta invites", done: false },
]

describe("project-card", () => {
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

  it("expands details through a 44px toggle, not hover alone", () => {
    const { container } = render(
      <ProjectCard title="Apollo launch" subtasks={SUBTASKS} status="on-track" />,
    )
    const toggle = screen.getByRole("button", { name: "Show details" })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(toggle.className).toContain("min-h-11")
    const detail = container.querySelector('[data-slot="project-card-detail"]') as HTMLElement
    expect(detail.hasAttribute("data-open")).toBe(false)
    expect(detail.className).toContain("grid-rows-[0fr]")

    fireEvent.click(toggle)
    expect(screen.getByRole("button", { name: "Hide details" }).getAttribute("aria-expanded")).toBe("true")
    expect(detail.getAttribute("data-open")).toBe("true")
    expect(detail.className).toContain("grid-rows-[1fr]")
  })

  it("prints the status word in the header and reports picker changes", () => {
    const onStatusChange = vi.fn()
    render(
      <ProjectCard
        title="Apollo launch"
        subtasks={SUBTASKS}
        status="on-track"
        onStatusChange={onStatusChange}
      />,
    )
    expect(screen.getAllByText("On track").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Show details" }))
    fireEvent.click(screen.getByRole("button", { name: "At risk" }))
    expect(onStatusChange).toHaveBeenCalledWith("at-risk")
  })

  it("hands the living example over on first pointer interaction", () => {
    const { container } = render(<Story />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getByText(/STATUS ON TRACK/)).toBeTruthy()
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
