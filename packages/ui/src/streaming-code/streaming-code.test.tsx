import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StreamingCode } from "./streaming-code"
import { streamingCodeVariants } from "./streaming-code.variants"
import Example from "./examples/streaming-code"

const CODE = "const answer = 42\nconsole.log(answer)"

describe("StreamingCode", () => {
  it("renders the language header and the full code", () => {
    const { container } = render(<StreamingCode code={CODE} language="typescript" />)
    expect(container.querySelector('[data-slot="streaming-code"]')?.getAttribute("data-language")).toBe("typescript")
    expect(screen.getByText("typescript")).toBeTruthy()
    expect(container.textContent).toContain("const answer = 42")
  })

  it("fires onComplete once the reveal settles", async () => {
    const onComplete = vi.fn()
    const { container } = render(<StreamingCode code={CODE} onComplete={onComplete} />)
    await waitFor(() => expect(onComplete).toHaveBeenCalled())
    expect(container.querySelector('[data-slot="streaming-code"]')?.getAttribute("data-complete")).toBe("true")
  })

  it("copy button reports the copy", async () => {
    const onCopy = vi.fn()
    render(<StreamingCode code={CODE} onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    await waitFor(() => expect(onCopy).toHaveBeenCalledTimes(1))
  })

  it("hides the header when showHeader is false", () => {
    render(<StreamingCode code={CODE} language="python" showHeader={false} />)
    expect(screen.queryByRole("button", { name: "Copy code" })).toBeNull()
    expect(screen.queryByText("python")).toBeNull()
  })

  it("variant classes keep the /35 hairline and no bold", () => {
    const classes = streamingCodeVariants({ size: "sm" })
    expect(classes).toContain("border-border/35")
    expect(classes).not.toContain("font-bold")
  })

  it("example language switcher replays with the new snippet", async () => {
    const { container } = render(<Example />)
    expect(container.textContent).toContain("greet")
    fireEvent.click(screen.getByRole("button", { name: "Python" }))
    await waitFor(() => expect(container.textContent).toContain("print"))
  })
})
