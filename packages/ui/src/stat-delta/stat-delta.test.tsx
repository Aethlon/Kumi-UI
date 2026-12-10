import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { StatDelta } from "./stat-delta"

describe("StatDelta", () => {
  it("renders a stat row with label, caption, value and pill", () => {
    const { container } = render(
      <StatDelta label="Signups" value="1,204" delta={6.3} caption="08:42 UTC" />,
    )
    expect(screen.getByText("Signups")).toBeTruthy()
    expect(screen.getByText("08:42 UTC")).toBeTruthy()
    expect(screen.getByText("1,204")).toBeTruthy()
    expect(screen.getByText("+6.3%")).toBeTruthy()
    expect(container.querySelector('[data-slot="stat-delta"]')).toBeTruthy()
  })

  it("renders a negative pill for a decline", () => {
    const { container } = render(
      <StatDelta label="Sessions" value="8,431" delta={-2.1} />,
    )
    const pill = container.querySelector("[data-tone]")
    expect(pill?.getAttribute("data-tone")).toBe("negative")
    expect(pill?.getAttribute("data-direction")).toBe("down")
    expect(screen.getByText(/decreased/)).toBeTruthy()
  })

  it("supports custom delta text and a flat reading", () => {
    render(<StatDelta label="Deploy time" value="3.2m" deltaText="−12s" />)
    expect(screen.getByText("−12s")).toBeTruthy()
    const flat = render(<StatDelta label="Uptime" value="100%" delta={0} />)
    expect(flat.container.querySelector("[data-tone]")?.getAttribute("data-tone")).toBe("neutral")
  })
})
