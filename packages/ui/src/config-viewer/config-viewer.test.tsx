import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ConfigViewer } from "./config-viewer"
import Example from "./examples/config-viewer"

const writeText = vi.fn(async (_text: string) => undefined)
const config = {
  server: { host: "0.0.0.0", port: 8080, tls: true },
  database: { host: "db.internal", port: 5432 },
}

describe("config-viewer", () => {
  it("flattens nested config to dot paths", () => {
    render(<ConfigViewer config={config} />)
    expect(screen.getByText("server.port")).toBeTruthy()
    expect(screen.getByText("8080")).toBeTruthy()
    expect(screen.getByText("database.host")).toBeTruthy()
    expect(screen.getByText("db.internal")).toBeTruthy()
  })

  it("filters by search and by group", () => {
    render(<ConfigViewer config={config} />)
    fireEvent.change(screen.getByLabelText("Search configuration"), {
      target: { value: "tls" },
    })
    expect(screen.getByText("server.tls")).toBeTruthy()
    expect(screen.queryByText("server.port")).toBeNull()
    expect(document.querySelector('[data-slot="config-viewer"]')?.getAttribute("data-count")).toBe("1")

    fireEvent.change(screen.getByLabelText("Search configuration"), { target: { value: "" } })
    fireEvent.click(screen.getByRole("button", { name: "database" }))
    expect(screen.getByText("database.port")).toBeTruthy()
    expect(screen.queryByText("server.port")).toBeNull()
  })

  it("copies a single entry and the visible JSON", () => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    writeText.mockClear()
    render(<ConfigViewer config={config} />)
    expect(screen.getByRole("button", { name: "Copy server.port" }).className).toContain("min-h-11")
    fireEvent.click(screen.getByRole("button", { name: "Copy server.port" }))
    expect(writeText).toHaveBeenCalledWith("server.port=8080")

    fireEvent.click(screen.getByRole("button", { name: "Copy config JSON" }))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('"server.port": 8080'))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('"database.host": "db.internal"'))
  })

  it("renders explicit entries", () => {
    render(
      <ConfigViewer
        entries={[{ key: "cache.ttl", value: 60, type: "number", group: "cache", description: "Seconds" }]}
      />,
    )
    expect(screen.getByText("cache.ttl")).toBeTruthy()
    expect(screen.getByText("number")).toBeTruthy()
  })

  it("renders the living example with flattened config", () => {
    render(<Example />)
    expect(screen.getByText("server.port")).toBeTruthy()
    expect(screen.getByText("database.host")).toBeTruthy()
  })
})
