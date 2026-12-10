/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChatComposer } from "./chat-composer"
import Example from "./examples/chat-composer"

const Story = () => <Example />

describe("chat-composer", () => {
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

  it("toggles apps and approval, and mirrors approval on the root", () => {
    const { container } = render(<ChatComposer />)
    const root = container.querySelector('[data-slot="chat-composer"]') as HTMLElement
    expect(root.getAttribute("data-approval")).toBe("required")

    const approval = screen.getByRole("button", { name: /Ask approval/ })
    expect(approval.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(approval)
    expect(root.getAttribute("data-approval")).toBe("auto")
    expect(screen.getByRole("button", { name: /Auto-run/ }).getAttribute("aria-pressed")).toBe("false")

    const github = screen.getByRole("button", { name: "GitHub" })
    expect(github.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(github)
    expect(github.getAttribute("aria-pressed")).toBe("false")
  })

  it("disables send while empty and enables it with a prompt", () => {
    render(<ChatComposer />)
    const send = () => screen.getByRole("button", { name: "Send message" }) as HTMLButtonElement
    expect(send().disabled).toBe(true)
    fireEvent.change(screen.getByLabelText("Chat composer prompt"), {
      target: { value: "Inspect the deploy" },
    })
    expect(send().disabled).toBe(false)
  })

  it("gives the app chips press polish and 44px touch targets", () => {
    render(<ChatComposer />)
    const chip = screen.getByRole("button", { name: "GitHub" })
    expect(chip.className).toContain("active:scale-[0.98]")
    expect(chip.className).toContain("min-h-11")
    expect(chip.className).toContain("motion-reduce:transition-none")
  })
})
