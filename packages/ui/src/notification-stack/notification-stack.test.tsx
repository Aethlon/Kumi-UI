/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { NotificationStack } from "./notification-stack"
import Example from "./examples/notification-stack"

const Story = () => <Example />

describe("notification-stack", () => {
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

  it("dismisses the front card and promotes the next, with a 44px dismiss target", () => {
    render(
      <NotificationStack
        defaultItems={[
          { id: "a", title: "Deploy complete" },
          { id: "b", title: "Relay offline" },
        ]}
      />,
    )
    expect(screen.getByText("2 LEFT")).toBeTruthy()
    const dismiss = screen.getByRole("button", { name: "Dismiss Deploy complete" })
    expect(dismiss.className).toContain("min-h-11")
    fireEvent.click(dismiss)
    expect(screen.getByText("1 LEFT")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Dismiss Relay offline" })).toBeTruthy()
  })

  it("living example autoplays and hands over on dismiss", () => {
    const { container } = render(<Story />)
    const root = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(root?.getAttribute("data-autoplay"))
    expect(screen.getByText("4 LEFT")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss Deploy complete" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText("3 LEFT")).toBeTruthy()
  })
})
