/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { NotificationCenter } from "./notification-center"
import Example from "./examples/notification-center"

const Story = () => <Example />

describe("notification-center", () => {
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

  it("announces the unread count on the trigger, not colour alone", () => {
    render(
      <NotificationCenter
        notifications={[
          { id: "1", title: "Deploy complete", unread: true },
          { id: "2", title: "Relay offline", unread: true },
        ]}
      />,
    )
    expect(screen.getByRole("button", { name: "Notifications, 2 unread" })).toBeTruthy()
  })

  it("living example starts with two unread and hands over on the bell press", () => {
    const { container } = render(<Story />)
    const root = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(root?.getAttribute("data-autoplay"))
    expect(screen.getByRole("button", { name: "Notifications, 2 unread" })).toBeTruthy()
    fireEvent.pointerDown(screen.getByRole("button", { name: "Notifications, 2 unread" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
