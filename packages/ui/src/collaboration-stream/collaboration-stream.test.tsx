/* Smoke test over the canonical example plus interaction assertions on the
   kind indicators and submit state (never animation timing). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CollaborationStream } from "./collaboration-stream"
import Example from "./examples/collaboration-stream"

const Story = () => <Example />

describe("collaboration-stream", () => {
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

  it("prints kind words with a hue per meaning on handoff and question rows", () => {
    const { container } = render(
      <CollaborationStream
        messages={[
          { id: "1", from: "Planner", to: "Builder", text: "Take this.", kind: "handoff" },
          { id: "2", from: "Builder", to: "Reviewer", text: "Check this?", kind: "question" },
          { id: "3", from: "Reviewer", to: "Builder", text: "Done." },
        ]}
      />,
    )
    const rows = container.querySelectorAll('[data-slot="collaboration-stream-row"]')
    expect(rows[0]?.getAttribute("data-kind")).toBe("handoff")
    expect(rows[0]?.textContent).toContain("handoff")
    expect(rows[1]?.getAttribute("data-kind")).toBe("question")
    expect(rows[1]?.className).toContain("bg-rx-amber")
    expect(rows[2]?.textContent).not.toContain("question")
  })

  it("announces new rows politely and submits the draft with Enter", () => {
    const onSend = vi.fn()
    const { container } = render(
      <CollaborationStream
        messages={[{ id: "1", from: "A", to: "B", text: "Hi." }]}
        onSend={onSend}
      />,
    )
    expect(container.querySelector("[aria-live='polite']")).toBeTruthy()

    const input = screen.getByLabelText("Message the team")
    fireEvent.change(input, { target: { value: "Linked the audit" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onSend).toHaveBeenCalledWith("Linked the audit")
    expect((input as HTMLInputElement).value).toBe("")
  })

  it("enters rows with the staggered list treatment", () => {
    const { container } = render(<Story />)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
  })
})
