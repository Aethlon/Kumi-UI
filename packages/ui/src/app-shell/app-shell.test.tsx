/* Smoke test over the canonical example plus slot/state assertions
   (never animation timing). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AppShell } from "./app-shell"
import Example from "./examples/app-shell"

const Story = () => <Example />

describe("app-shell", () => {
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

  it("renders sidebar, header and content slots with a scrolling rail", () => {
    const { container } = render(
      <AppShell sidebar={<p>Side</p>} header={<p>Head</p>}>
        <p>Body</p>
      </AppShell>,
    )
    const sidebar = container.querySelector('[data-slot="app-shell-sidebar"]')
    expect(sidebar?.textContent).toBe("Side")
    expect(sidebar?.className).toContain("hidden")
    expect(sidebar?.className).toContain("md:block")
    expect(sidebar?.className).toContain("max-h-svh")
    expect(sidebar?.className).toContain("overscroll-contain")
    expect(container.querySelector('[data-slot="app-shell-header"]')?.textContent).toBe("Head")
    expect(container.querySelector('[data-slot="app-shell-content"]')?.textContent).toBe("Body")
  })

  it("omits empty slots", () => {
    const { container } = render(<AppShell>Only body</AppShell>)
    expect(container.querySelector('[data-slot="app-shell-sidebar"]')).toBeNull()
    expect(container.querySelector('[data-slot="app-shell-header"]')).toBeNull()
  })

  it("example rail selection drives the header label", () => {
    render(<Story />)
    expect(screen.getByText("SECTION / HOME")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Runs" }))
    expect(screen.getByText("SECTION / RUNS")).toBeTruthy()
  })
})
