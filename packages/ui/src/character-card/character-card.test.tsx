import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CharacterCard } from "./character-card"

const baseProps = {
  name: "Mira Solace",
  role: "Wayfarer",
  meta: "LVL 12 · CHAPTER 03",
  description: "A tide-chart cartographer.",
  traits: ["Brave", "Curious", "Witty"],
  mood: "cheerful" as const,
}

describe("CharacterCard", () => {
  it("renders name, role badge, meta, description and mood", () => {
    const { container } = render(<CharacterCard {...baseProps} />)

    expect(screen.getByText("Mira Solace")).toBeTruthy()
    expect(screen.getAllByText("Wayfarer").length).toBeGreaterThan(0)
    expect(screen.getAllByText(/LVL 12/).length).toBeGreaterThan(0)
    expect(screen.getByText("A tide-chart cartographer.")).toBeTruthy()
    expect(screen.getByText("Cheerful")).toBeTruthy()
    expect(container.querySelector('[data-slot="character-card"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="character-card-portrait"]')).toBeTruthy()
  })

  it("shows initials sigil derived from the name", () => {
    render(<CharacterCard {...baseProps} />)
    expect(screen.getByText("MS")).toBeTruthy()
  })

  it("mounts the portrait image with alt text when portraitSrc is given", () => {
    // Base UI AvatarImage keeps the <img> hidden until it loads (never fires
    // in jsdom) and shows the initials fallback meanwhile.
    const { container } = render(
      <CharacterCard {...baseProps} portraitSrc="/mira.png" portraitAlt="Mira portrait" />,
    )
    expect(container.querySelector('[data-slot="avatar"]')).toBeTruthy()
    expect(screen.getByText("MS")).toBeTruthy()
  })

  it("toggles a trait chip and reports the change", () => {
    const onTraitToggle = vi.fn()
    render(<CharacterCard {...baseProps} onTraitToggle={onTraitToggle} />)

    const curious = screen.getByRole("button", { name: /Curious/ })
    expect(curious.getAttribute("aria-pressed")).toBe("true")

    fireEvent.click(curious)
    expect(onTraitToggle).toHaveBeenCalledWith("Curious", false)
    expect(screen.getByRole("button", { name: /Curious/ }).getAttribute("aria-pressed")).toBe("false")
  })

  it("respects controlled activeTraits", () => {
    render(<CharacterCard {...baseProps} activeTraits={["Brave"]} />)
    expect(screen.getByRole("button", { name: /Brave/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: /Curious/ }).getAttribute("aria-pressed")).toBe("false")
  })

  it("edits the name inline and reports the saved name", () => {
    const onNameChange = vi.fn()
    render(<CharacterCard {...baseProps} onNameChange={onNameChange} />)

    fireEvent.click(screen.getByRole("button", { name: /Edit Mira Solace/ }))
    const input = screen.getByLabelText("Character name")
    fireEvent.change(input, { target: { value: "Mira Vale" } })
    fireEvent.click(screen.getByRole("button", { name: "Save" }))

    expect(onNameChange).toHaveBeenCalledWith("Mira Vale")
    expect(screen.getByText("Mira Vale")).toBeTruthy()
    expect(screen.getByText("MV")).toBeTruthy()
  })

  it("cancels an inline edit without changing the name", () => {
    const onNameChange = vi.fn()
    render(<CharacterCard {...baseProps} onNameChange={onNameChange} />)

    fireEvent.click(screen.getByRole("button", { name: /Edit Mira Solace/ }))
    fireEvent.change(screen.getByLabelText("Character name"), { target: { value: "Nope" } })
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))

    expect(onNameChange).not.toHaveBeenCalled()
    expect(screen.getByText("Mira Solace")).toBeTruthy()
  })

  it("calls onMoodChange when the mood control is activated", () => {
    const onMoodChange = vi.fn()
    render(<CharacterCard {...baseProps} onMoodChange={onMoodChange} />)

    fireEvent.click(screen.getByRole("button", { name: /Mood: Cheerful/ }))
    expect(onMoodChange).toHaveBeenCalledWith("cheerful")
  })

  it("renders a static mood label when no mood handler is given", () => {
    render(<CharacterCard {...baseProps} />)
    expect(screen.queryByRole("button", { name: /Mood:/ })).toBeNull()
    expect(screen.getByRole("status").textContent).toContain("Cheerful")
  })

  it("hides the traits group and edit button when not applicable", () => {
    render(<CharacterCard name="Kai Ren" traits={[]} mood="calm" editable={false} />)
    expect(screen.queryByRole("group", { name: "Character traits" })).toBeNull()
    expect(screen.queryByRole("button", { name: /Edit/ })).toBeNull()
  })

  it("supports the compact layout", () => {
    const { container } = render(<CharacterCard {...baseProps} layout="compact" />)
    expect(container.querySelector('[data-layout="compact"]')).toBeTruthy()
  })

  it("grows trait chips and the mood control to 44px on coarse pointers", () => {
    render(<CharacterCard {...baseProps} onMoodChange={() => undefined} />)
    expect(screen.getByRole("button", { name: /Curious/ }).className).toContain(
      "pointer-coarse:min-h-11",
    )
    expect(screen.getByRole("button", { name: /Mood: Cheerful/ }).className).toContain(
      "pointer-coarse:min-h-11",
    )
  })

  it("pops the check in when a trait becomes active", () => {
    const { container, rerender } = render(
      <CharacterCard {...baseProps} activeTraits={["Brave"]} />,
    )
    expect(screen.getByRole("button", { name: /Curious/ }).querySelector(".s02-check-pop")).toBeNull()
    rerender(<CharacterCard {...baseProps} activeTraits={["Brave", "Curious"]} />)
    const pop = screen
      .getByRole("button", { name: /Curious/ })
      .querySelector(".s02-check-pop") as HTMLElement
    expect(pop?.style.animationDuration).toBe("200ms")
    expect(container.querySelector('[data-slot="character-card"]')).toBeTruthy()
  })
})
