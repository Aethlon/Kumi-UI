/* Generated smoke test plus interaction coverage: renders the canonical
   example from ./examples in jsdom and checks that its aria references
   resolve, then asserts the primary page state contract. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "./pagination"
import Example from "./examples/pagination"

const Story = () => <Example />

describe("pagination", () => {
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

  it("marks the active page with aria-current and an eased state tween", () => {
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink isActive>2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink>3</PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    )
    const active = screen.getByRole("button", { name: "2" })
    expect(active.getAttribute("aria-current")).toBe("page")
    expect(active.getAttribute("data-active")).toBe("true")
    expect(active.className).toContain("bg-muted")
    expect(active.className).toContain("transition-[background-color,color,transform]")
    const inactive = screen.getByRole("button", { name: "3" })
    expect(inactive.getAttribute("aria-current")).toBeNull()
    expect(inactive.className).not.toContain("bg-brand")
  })

  it("example starts on page 2 and stays static under reduced motion", () => {
    const { container } = render(<Story />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("PAGE / 02 OF 05")).toBeTruthy()
    fireEvent.pointerDown(container.firstElementChild as Element)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
