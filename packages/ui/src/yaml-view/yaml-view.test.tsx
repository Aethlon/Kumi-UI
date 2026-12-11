import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { YamlView } from "./yaml-view"

const writeText = vi.fn(async (_text: string) => undefined)
const data = {
  service: "kumi-web",
  replicas: 2,
  ports: [8080, 8443],
  database: { host: "db.internal", port: 5432, ssl: true },
}

describe("yaml-view", () => {
  it("serializes data to YAML lines", () => {
    const { container } = render(<YamlView data={data} />)
    expect(container.textContent).toContain("service: kumi-web")
    expect(container.textContent).toContain("replicas: 2")
    expect(container.textContent).toContain("- 8080")
    expect(container.textContent).toContain("host: db.internal")
  })

  it("copies the YAML text", () => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    writeText.mockClear()
    render(<YamlView data={data} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("service: kumi-web"))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("port: 5432"))
  })

  it("renders pre-formatted code as-is", () => {
    const { container } = render(<YamlView code={"already: formatted\nlist:\n  - one"} />)
    expect(container.textContent).toContain("already: formatted")
  })

  it("announces the line count and re-enters the body when the document changes", () => {
    const { container, rerender } = render(<YamlView data={data} />)
    const root = container.querySelector('[data-slot="yaml-view"]')
    const body = container.querySelector('[data-slot="yaml-view-body"]')
    expect(root?.getAttribute("data-lines")).toBe("9")
    expect(screen.getByText("9 LINES")).toBeTruthy()
    expect(body?.className).toContain("s02-pop-in")
    expect(body?.className).toContain("overflow-x-auto")
    expect(body?.className).toContain("overscroll-contain")

    rerender(<YamlView data={{ service: "kumi-web", replicas: 6 }} />)
    expect(container.querySelector('[data-slot="yaml-view"]')?.getAttribute("data-lines")).toBe("2")
    expect(screen.getByText("2 LINES")).toBeTruthy()
    expect(container.textContent).toContain("replicas: 6")
  })

  it("root carries the eased chrome and compact density", () => {
    const { container } = render(<YamlView data={data} density="compact" />)
    const root = container.querySelector('[data-slot="yaml-view"]')
    expect(root?.className).toContain("transition-colors")
    expect(root?.className).toContain("ease-[var(--ease-snappy)]")
    expect(root?.className).toContain("p-3")
  })
})
