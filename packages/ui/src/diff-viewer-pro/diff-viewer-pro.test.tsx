import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DiffViewerPro } from "./diff-viewer-pro"

const CODE = ["@@ -1,2 +1,2 @@", " ctx", "-old line", "+new line"].join("\n")

describe("DiffViewerPro", () => {
  it("renders unified diff lines with gutter numbers and counts", () => {
    const { container } = render(<DiffViewerPro filename="src/a.ts" code={CODE} />)
    expect(screen.getByText("src/a.ts")).toBeTruthy()
    expect(screen.getByText("old line")).toBeTruthy()
    expect(screen.getByText("new line")).toBeTruthy()
    expect(screen.getByText("+1")).toBeTruthy()
    expect(screen.getByText("−1")).toBeTruthy()
    expect(container.querySelector('[data-slot="diff-viewer-pro"]')).toBeTruthy()
    expect(container.querySelector('[data-kind="add"]')).toBeTruthy()
    expect(container.querySelector('[data-kind="del"]')).toBeTruthy()
  })

  it("accepts structured lines without parsing code", () => {
    render(
      <DiffViewerPro
        lines={[
          { kind: "hunk", text: "@@ -5,1 +5,2 @@" },
          { kind: "add", text: "added()", newNo: 6 },
        ]}
      />,
    )
    expect(screen.getByText("added()")).toBeTruthy()
    expect(screen.getByText("@@ -5,1 +5,2 @@")).toBeTruthy()
  })

  it("renders an empty state for no lines", () => {
    render(<DiffViewerPro />)
    expect(screen.getByText("No changes.")).toBeTruthy()
  })
})
