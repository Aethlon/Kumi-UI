import { fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ProviderIcons } from "./provider-icons"

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("ProviderIcons", () => {
  it("renders the built-in provider tiles", () => {
    const { container } = render(<ProviderIcons />)
    expect(container.querySelectorAll("[data-provider]").length).toBe(40)
    expect(screen.getByText("Anthropic")).toBeTruthy()
    expect(screen.getByText("OpenAI")).toBeTruthy()
  })

  it("filters by search", () => {
    render(<ProviderIcons />)
    fireEvent.change(screen.getByLabelText("Search providers"), { target: { value: "mistral" } })
    expect(screen.getByText("Mistral")).toBeTruthy()
    expect(screen.queryByText("Anthropic")).toBeNull()
  })

  it("copies the import snippet on click", () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<ProviderIcons />)
    fireEvent.click(screen.getByRole("button", { name: /Copy import for Anthropic/i }))
    expect(writeText).toHaveBeenCalledWith('import { AnthropicIcon } from "@kumi/icons"')
  })

  it("changes icon size with the size toggle", () => {
    const { container } = render(<ProviderIcons />)
    fireEvent.click(screen.getByRole("radio", { name: "32 pixels" }))
    const svg = container.querySelector("[data-provider='anthropic'] svg")
    expect(svg?.getAttribute("width")).toBe("32")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<ProviderIcons />)
    expect(container.querySelector('[data-slot="provider-icons"]')).toBeTruthy()
  })
})
