/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { IntegrationSettings } from "./integration-settings"
import Example from "./examples/integration-settings"

const Story = () => <Example />

describe("IntegrationSettings interactions", () => {
  it("toggles the enabled switch, restages the save status and reports the save", () => {
    const onSave = vi.fn()
    const { container } = render(
      <IntegrationSettings
        integration={{
          name: "Slack",
          apiKey: "sk_live_abcd1234",
          siteUrl: "https://hooks.example.com",
          timezone: "UTC",
          enabled: true,
        }}
        validated
        onSave={onSave}
      />,
    )
    expect(screen.getByText("Connected")).toBeTruthy()
    const status = screen.getByRole("status")
    expect(status.textContent).toContain("All changes saved")

    fireEvent.click(screen.getByRole("switch", { name: "Enabled" }))
    expect(screen.getByText("Disabled")).toBeTruthy()
    expect(status.textContent).toContain("Unsaved changes")
    expect(Array.from(status.querySelectorAll("span")).some((s) => s.className.includes("s02-pop-in"))).toBe(true)

    const form = container.querySelector("form") as HTMLElement
    fireEvent.submit(form)
    expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ enabled: false, timezone: "UTC" }))
    expect(status.textContent).toContain("Saved")
    expect(screen.getByRole("button", { name: /Saved/ }).hasAttribute("disabled")).toBe(true)
  })

  it("gives the API-key eye toggle a 44px touch target and toggles visibility", () => {
    const { container } = render(
      <IntegrationSettings
        integration={{ name: "Slack", apiKey: "sk_live_abcd1234", siteUrl: "", timezone: "UTC", enabled: true }}
      />,
    )
    const eye = screen.getByRole("button", { name: "Show API key" })
    expect(eye.className).toContain("size-11")
    expect(eye.className).toContain("active:scale-[0.98]")
    const input = container.querySelector("#integration-api-key") as HTMLElement
    expect(input.getAttribute("type")).toBe("password")
    fireEvent.click(eye)
    expect(screen.getByRole("button", { name: "Hide API key" }).getAttribute("aria-pressed")).toBe("true")
    expect(input.getAttribute("type")).toBe("text")
  })

  it("living example starts static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})

describe("integration-settings", () => {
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
})
