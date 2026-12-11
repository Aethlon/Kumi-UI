/* Smoke test over the canonical example plus interaction/state assertions
   (never animation timing). */
import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./breadcrumb"
import Example from "./examples/breadcrumb"

const Story = () => <Example />

describe("breadcrumb", () => {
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

  it("marks the current page and gives links a focus ring and 44px coarse target", () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#relays">Relays</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>Telemetry</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    )
    expect(screen.getByText("Telemetry").getAttribute("aria-current")).toBe("page")
    const link = screen.getByRole("link", { name: "Relays" })
    expect(link.className).toContain("focus-visible:ring-3")
    expect(link.className).toContain("pointer-coarse:min-h-11")
    expect(link.className).toContain("duration-150")
    expect(link.className).toContain("hover:underline")
  })

  it("example readout tracks the current page", () => {
    render(<Story />)
    expect(screen.getByText("PAGE / TELEMETRY")).toBeTruthy()
    expect(screen.getByText("Telemetry").getAttribute("aria-current")).toBe("page")
  })
})
