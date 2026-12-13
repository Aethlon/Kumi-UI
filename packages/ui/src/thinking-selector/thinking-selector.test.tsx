import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ThinkingSelector } from "./thinking-selector"
import type { ThinkingModel } from "./thinking-selector.types"

const MODELS: ThinkingModel[] = [
  {
    id: "sonnet",
    name: "Claude Sonnet",
    provider: "anthropic",
    detail: "200K context",
    priceIn: 3,
    priceOut: 15,
    thinking: true,
    badges: ["Thinking"],
  },
  {
    id: "mini",
    name: "GPT Mini",
    provider: "openai",
    detail: "400K context",
    priceIn: 0.25,
    priceOut: 2,
  },
]

describe("ThinkingSelector", () => {
  it("renders providers, models and the thinking control", () => {
    render(<ThinkingSelector models={MODELS} defaultValue={{ modelId: "sonnet", thinking: "high" }} />)
    expect(screen.getAllByText("Claude Sonnet").length).toBeGreaterThan(0)
    expect(screen.getByText("GPT Mini")).toBeTruthy()
    expect(screen.getByRole("radio", { name: "High" })).toBeTruthy()
    expect(screen.getByRole("slider", { name: "Thinking effort" })).toBeTruthy()
  })

  it("filters by provider tab and search", () => {
    render(<ThinkingSelector models={MODELS} defaultValue={{ modelId: "sonnet", thinking: "off" }} />)
    fireEvent.click(screen.getByRole("tab", { name: /OpenAI/i }))
    expect(screen.queryByRole("radio", { name: /Claude Sonnet/i })).toBeNull()
    fireEvent.change(screen.getByLabelText("Search models"), { target: { value: "gpt" } })
    expect(screen.getByText("GPT Mini")).toBeTruthy()
  })

  it("fires onChange with clamped thinking when switching to a capped model", () => {
    const onChange = vi.fn()
    render(
      <ThinkingSelector
        models={MODELS}
        value={{ modelId: "sonnet", thinking: "high" }}
        onChange={onChange}
      />,
    )
    fireEvent.click(screen.getByRole("radio", { name: /GPT Mini/i }))
    expect(onChange).toHaveBeenCalledWith({ modelId: "mini", thinking: "low" })
  })

  it("disables thinking levels above the model cap", () => {
    render(<ThinkingSelector models={MODELS} defaultValue={{ modelId: "mini", thinking: "low" }} />)
    expect(screen.getByText(/No extended thinking/i)).toBeTruthy()
    expect((screen.getByRole("radio", { name: "High" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("moves thinking with arrow keys", () => {
    const onChange = vi.fn()
    const { container } = render(
      <ThinkingSelector
        models={MODELS}
        value={{ modelId: "sonnet", thinking: "low" }}
        onChange={onChange}
      />,
    )
    const group = container.querySelector('[aria-label="Thinking effort"]') as HTMLElement
    fireEvent.keyDown(group, { key: "ArrowRight" })
    expect(onChange).toHaveBeenCalledWith({ modelId: "sonnet", thinking: "medium" })
  })

  it("shows capabilities on row hover", () => {
    render(<ThinkingSelector models={MODELS} defaultValue={{ modelId: "sonnet", thinking: "off" }} />)
    fireEvent.mouseEnter(screen.getByRole("radio", { name: /Claude Sonnet/i }))
    expect(screen.getByText("Up to ULTRA")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<ThinkingSelector models={MODELS} />)
    expect(container.querySelector('[data-slot="thinking-selector"]')).toBeTruthy()
  })
})
