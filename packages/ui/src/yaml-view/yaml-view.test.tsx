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
})
