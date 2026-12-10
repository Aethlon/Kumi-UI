import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EventCard } from "./event-card"

describe("event-card", () => {
  it("renders title, description and time", () => {
    render(
      <EventCard
        kind="success"
        title="Deploy finished"
        description="kumi-web@1.4.2 is live"
        time="08:42"
        meta="deploy_8821"
      />,
    )
    expect(screen.getByText("Deploy finished")).toBeTruthy()
    expect(screen.getByText("kumi-web@1.4.2 is live")).toBeTruthy()
    expect(screen.getByText("08:42")).toBeTruthy()
    expect(screen.getByText("deploy_8821")).toBeTruthy()
    expect(screen.getByText("Success")).toBeTruthy()
  })

  it("fires onClick when clickable", () => {
    const onClick = vi.fn()
    render(<EventCard title="invoice.paid" time="08:42" onClick={onClick} />)
    fireEvent.click(screen.getByRole("button", { name: /invoice\.paid/ }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("renders as a static article without onClick", () => {
    const { container } = render(<EventCard title="Static" time="09:00" />)
    expect(container.querySelector('[data-slot="event-card"]')?.tagName).toBe("ARTICLE")
  })
})
