import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PresetCard } from "./preset-card"
import { PresetCardExample } from "./examples/preset-card"

describe("PresetCard", () => {
  it("renders the name, badge, dotmatrix meta, and parameter rows", () => {
    render(
      <PresetCard
        name="Portrait soft"
        badge="Portrait"
        model="SDXL 1.0"
        steps={30}
        guidance={7.5}
        sampler="DPM++ 2M Karras"
        parameters={[
          { label: "Size", value: "1024 × 1024" },
          { label: "Seed", value: "Random" },
        ]}
      />,
    )

    expect(screen.getByText("Portrait soft")).toBeTruthy()
    expect(screen.getByText("Portrait")).toBeTruthy()

    const meta = screen.getByText(/SDXL 1\.0/)
    expect(meta.textContent).toContain("STEPS 30")
    expect(meta.textContent).toContain("GUIDANCE 7.5")
    expect(meta.textContent).toContain("SAMPLER DPM++ 2M Karras")
    expect(meta.className).toContain("font-dotmatrix")

    expect(screen.getByText("Size")).toBeTruthy()
    expect(screen.getByText("1024 × 1024")).toBeTruthy()
    expect(screen.getByText("Seed")).toBeTruthy()
    expect(screen.getByText("Random")).toBeTruthy()
  })

  it("toggles the applied state when uncontrolled", () => {
    const onApply = vi.fn()
    const { container } = render(<PresetCard name="Portrait soft" onApply={onApply} />)

    const apply = screen.getByRole("button", { name: /apply portrait soft preset/i })
    expect(apply.getAttribute("aria-pressed")).toBe("false")
    expect(container.querySelector('[data-slot="preset-card"]')?.getAttribute("data-applied")).toBe(
      "false",
    )

    fireEvent.click(apply)

    expect(onApply).toHaveBeenCalledWith(true)
    expect(
      screen.getByRole("button", { name: /applied portrait soft preset/i }).getAttribute("aria-pressed"),
    ).toBe("true")
    expect(screen.getAllByText("Applied").length).toBeGreaterThan(0)
    expect(container.querySelector('[data-slot="preset-card"]')?.getAttribute("data-applied")).toBe(
      "true",
    )

    fireEvent.click(screen.getByRole("button", { name: /applied portrait soft preset/i }))

    expect(onApply).toHaveBeenLastCalledWith(false)
    expect(
      screen.getByRole("button", { name: /apply portrait soft preset/i }).getAttribute("aria-pressed"),
    ).toBe("false")
  })

  it("reports the next value without changing a controlled applied state", () => {
    const onApply = vi.fn()
    render(<PresetCard name="Portrait soft" applied={false} onApply={onApply} />)

    fireEvent.click(screen.getByRole("button", { name: /apply portrait soft preset/i }))

    expect(onApply).toHaveBeenCalledWith(true)
    expect(
      screen.getByRole("button", { name: /apply portrait soft preset/i }).getAttribute("aria-pressed"),
    ).toBe("false")
  })

  it("renders duplicate and delete actions only when handlers are provided", () => {
    const onDuplicate = vi.fn()
    const onDelete = vi.fn()
    const { rerender } = render(<PresetCard name="Portrait soft" />)
    expect(screen.queryByRole("button", { name: /duplicate portrait soft preset/i })).toBeNull()
    expect(screen.queryByRole("button", { name: /delete portrait soft preset/i })).toBeNull()

    rerender(
      <PresetCard name="Portrait soft" onDuplicate={onDuplicate} onDelete={onDelete} />,
    )
    fireEvent.click(screen.getByRole("button", { name: /duplicate portrait soft preset/i }))
    fireEvent.click(screen.getByRole("button", { name: /delete portrait soft preset/i }))
    expect(onDuplicate).toHaveBeenCalledTimes(1)
    expect(onDelete).toHaveBeenCalledTimes(1)
  })

  it("toggles the switch when uncontrolled and reports controlled changes", () => {
    const onEnabledChange = vi.fn()
    const { rerender } = render(
      <PresetCard name="Portrait soft" toggleLabel="Auto-apply" onEnabledChange={onEnabledChange} />,
    )

    const toggle = screen.getByRole("switch", { name: /auto-apply for portrait soft preset/i })
    expect(toggle.getAttribute("aria-checked")).toBe("true")

    fireEvent.click(toggle)
    expect(onEnabledChange).toHaveBeenCalledWith(false)
    expect(
      screen.getByRole("switch", { name: /auto-apply for portrait soft preset/i }).getAttribute("aria-checked"),
    ).toBe("false")

    rerender(
      <PresetCard
        name="Portrait soft"
        toggleLabel="Auto-apply"
        enabled={false}
        onEnabledChange={onEnabledChange}
      />,
    )
    fireEvent.click(screen.getByRole("switch", { name: /auto-apply for portrait soft preset/i }))
    expect(onEnabledChange).toHaveBeenLastCalledWith(true)
    expect(
      screen.getByRole("switch", { name: /auto-apply for portrait soft preset/i }).getAttribute("aria-checked"),
    ).toBe("false")
  })

  it("disables the apply button, switch, and actions when disabled", () => {
    render(
      <PresetCard
        name="Portrait soft"
        disabled
        onDuplicate={() => undefined}
        onDelete={() => undefined}
      />,
    )

    expect(
      screen.getByRole("button", { name: /apply portrait soft preset/i }).hasAttribute("disabled"),
    ).toBe(true)
    /* Base UI marks a disabled switch with data-disabled rather than the
       native disabled attribute. */
    expect(
      screen.getByRole("switch", { name: /enabled for portrait soft preset/i }).hasAttribute("data-disabled"),
    ).toBe(true)
    expect(
      screen.getByRole("button", { name: /duplicate portrait soft preset/i }).hasAttribute("disabled"),
    ).toBe(true)
    expect(
      screen.getByRole("button", { name: /delete portrait soft preset/i }).hasAttribute("disabled"),
    ).toBe(true)
  })

  it("hides a deleted preset in the example and restores it on undo", () => {
    render(<PresetCardExample />)

    fireEvent.click(screen.getByRole("button", { name: /delete portrait soft preset/i }))
    expect(screen.queryByText("Portrait soft")).toBeNull()
    expect(screen.getByText("Portrait soft deleted")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Undo" }))
    expect(screen.getByText("Portrait soft")).toBeTruthy()
    expect(screen.queryByText("Portrait soft deleted")).toBeNull()
  })

  it("keeps 44px targets and pops the applied badge in with its word", () => {
    const { container } = render(<PresetCard name="Portrait soft" />)

    const apply = screen.getByRole("button", { name: /apply portrait soft preset/i })
    expect(apply.className).toContain("min-h-11")

    fireEvent.click(apply)

    const badge = container.querySelector('[data-slot="preset-card-applied-badge"]')
    expect(badge?.textContent).toContain("Applied")
    expect(badge?.className).toContain("s02-pop-in")
  })

  it("applies a preset from the example", () => {
    render(<PresetCardExample />)

    fireEvent.click(screen.getByRole("button", { name: /apply product clean preset/i }))

    expect(
      screen.getByRole("button", { name: /applied product clean preset/i }).getAttribute("aria-pressed"),
    ).toBe("true")
    expect(screen.getByText(/APPLIED · PRODUCT CLEAN/i)).toBeTruthy()
  })
})
