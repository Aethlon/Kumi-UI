import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FaqBlock } from "./faq-block"
import type { FaqBlockItem } from "./faq-block.types"
import Example from "./examples/faq-block"

const ITEMS: FaqBlockItem[] = [
  {
    id: "shipping",
    question: "How long does shipping take?",
    answer: "Standard delivery arrives in 3–5 business days.",
  },
  {
    id: "returns",
    question: "Can I return an item?",
    answer: "Yes, within 30 days for a full refund.",
  },
  {
    id: "warranty",
    question: "What does the warranty cover?",
    answer: "Defects in materials and workmanship for two years.",
  },
]

function trigger(question: string) {
  return screen.getByRole("button", { name: question })
}

describe("FaqBlock", () => {
  it("renders the heading, meta count and every question", () => {
    const { container } = render(
      <FaqBlock
        eyebrow="Support"
        description="Answers up front."
        items={ITEMS}
      />,
    )

    expect(container.querySelector('[data-slot="faq-block"]')).toBeTruthy()
    expect(screen.getByText("Support")).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Frequently asked questions" })).toBeTruthy()
    expect(screen.getByText("Answers up front.")).toBeTruthy()
    expect(screen.getByText(/03 questions/)).toBeTruthy()
    for (const item of ITEMS) {
      expect(trigger(item.question as string).getAttribute("aria-expanded")).toBe("false")
    }
  })

  it("opens the defaultValue items on first render", () => {
    render(<FaqBlock items={ITEMS} defaultValue={["shipping"]} />)

    expect(trigger("How long does shipping take?").getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByText("Standard delivery arrives in 3–5 business days.")).toBeTruthy()
    expect(trigger("Can I return an item?").getAttribute("aria-expanded")).toBe("false")
  })

  it("toggles an answer open and closed from its question button", () => {
    render(<FaqBlock items={ITEMS} />)

    fireEvent.click(trigger("Can I return an item?"))
    expect(trigger("Can I return an item?").getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByText("Yes, within 30 days for a full refund.")).toBeTruthy()

    fireEvent.click(trigger("Can I return an item?"))
    expect(trigger("Can I return an item?").getAttribute("aria-expanded")).toBe("false")
  })

  it("single mode closes the previous answer when another opens", () => {
    render(<FaqBlock items={ITEMS} defaultValue={["shipping"]} />)

    fireEvent.click(trigger("Can I return an item?"))

    expect(trigger("How long does shipping take?").getAttribute("aria-expanded")).toBe("false")
    expect(trigger("Can I return an item?").getAttribute("aria-expanded")).toBe("true")
  })

  it("multiple mode keeps earlier answers open", () => {
    render(<FaqBlock items={ITEMS} mode="multiple" defaultValue={["shipping"]} />)

    fireEvent.click(trigger("Can I return an item?"))
    fireEvent.click(trigger("What does the warranty cover?"))

    expect(trigger("How long does shipping take?").getAttribute("aria-expanded")).toBe("true")
    expect(trigger("Can I return an item?").getAttribute("aria-expanded")).toBe("true")
    expect(trigger("What does the warranty cover?").getAttribute("aria-expanded")).toBe("true")
  })

  it("reports the next open ids in controlled mode", () => {
    const onValueChange = vi.fn()
    render(
      <FaqBlock items={ITEMS} value={["shipping"]} onValueChange={onValueChange} />,
    )

    fireEvent.click(trigger("Can I return an item?"))

    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenCalledWith(["returns"])
  })

  it("renders an empty state when there are no items", () => {
    const { container } = render(<FaqBlock items={[]} />)

    expect(screen.getByText("No questions yet.")).toBeTruthy()
    expect(container.querySelector('[data-slot="faq-block-empty"]')).toBeTruthy()
    expect(screen.queryByRole("button")).toBeNull()
  })

  it("the interactive example toggles mode and open-first state", () => {
    render(<Example />)

    expect(trigger("How long does shipping take?").getAttribute("aria-expanded")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: "Multiple" }))
    fireEvent.click(trigger("Can I return or exchange an item?"))
    expect(trigger("How long does shipping take?").getAttribute("aria-expanded")).toBe("true")
    expect(trigger("Can I return or exchange an item?").getAttribute("aria-expanded")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: "On" }))
    expect(screen.getByRole("button", { name: "Off" })).toBeTruthy()
    expect(trigger("How long does shipping take?").getAttribute("aria-expanded")).toBe("false")
    expect(trigger("Can I return or exchange an item?").getAttribute("aria-expanded")).toBe("false")
  })
})
