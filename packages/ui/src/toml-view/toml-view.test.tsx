import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TomlView } from "./toml-view"

const writeText = vi.fn(async (_text: string) => undefined)
const data = {
  title: "kumi-web",
  debug: true,
  ports: [8080, 8443],
  database: { host: "localhost", port: 5432 },
}

describe("toml-view", () => {
  it("serializes scalars then table sections", () => {
    const { container } = render(<TomlView data={data} />)
    expect(container.textContent).toContain('title = "kumi-web"')
    expect(container.textContent).toContain("debug = true")
    expect(container.textContent).toContain("[database]")
    expect(container.textContent).toContain("port = 5432")
  })

  it("copies the TOML text", () => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    writeText.mockClear()
    render(<TomlView data={data} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("[database]"))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("ports = [8080, 8443]"))
  })

  it("renders pre-formatted code as-is", () => {
    const { container } = render(<TomlView code={'mode = "prod"'} />)
    expect(container.textContent).toContain('mode = "prod"')
  })
})
