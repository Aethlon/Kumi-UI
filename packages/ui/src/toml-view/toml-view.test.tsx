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

  it("announces the line count and re-enters the body when the document changes", () => {
    const { container, rerender } = render(<TomlView data={data} />)
    const root = container.querySelector('[data-slot="toml-view"]')
    const body = container.querySelector('[data-slot="toml-view-body"]')
    expect(root?.getAttribute("data-lines")).toBe("7")
    expect(screen.getByText("7 LINES")).toBeTruthy()
    expect(body?.className).toContain("s02-pop-in")
    expect(body?.className).toContain("overflow-x-auto")
    expect(body?.className).toContain("overscroll-contain")

    rerender(<TomlView data={{ title: "kumi-web", database: { host: "db.prod.internal" } }} />)
    expect(container.querySelector('[data-slot="toml-view"]')?.getAttribute("data-lines")).toBe("4")
    expect(screen.getByText("4 LINES")).toBeTruthy()
    expect(container.textContent).toContain("db.prod.internal")
  })

  it("root carries the eased focus-safe chrome and compact density", () => {
    const { container } = render(<TomlView data={data} density="compact" />)
    const root = container.querySelector('[data-slot="toml-view"]')
    expect(root?.className).toContain("transition-colors")
    expect(root?.className).toContain("ease-[var(--ease-snappy)]")
    expect(root?.className).toContain("p-3")
  })
})
