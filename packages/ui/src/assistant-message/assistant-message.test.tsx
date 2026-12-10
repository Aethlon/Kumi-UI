import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AssistantMessage } from "./assistant-message"
import { assistantMessageVariants } from "./assistant-message.variants"
import Example from "./examples/assistant-message"

describe("AssistantMessage", () => {
  it("renders author, time, text and meta", () => {
    const { container } = render(
      <AssistantMessage time="08:41" meta="1.2s · 3 sources">
        Scored 128 chunks
      </AssistantMessage>,
    )
    expect(container.querySelector('[data-slot="assistant-message"]')).toBeTruthy()
    expect(screen.getByText("Scored 128 chunks")).toBeTruthy()
    expect(screen.getByText("08:41")).toBeTruthy()
    expect(screen.getByText("1.2s · 3 sources")).toBeTruthy()
  })

  it("marks streaming state on the root", () => {
    const { container } = render(<AssistantMessage streaming>Working</AssistantMessage>)
    expect(container.querySelector('[data-slot="assistant-message"]')?.getAttribute("data-streaming")).toBe("true")
  })

  it("exposes variants", () => {
    expect(assistantMessageVariants({ variant: "quiet" })).toContain("text-muted-foreground")
  })
})

describe("AssistantMessageExample", () => {
  it("toggles streaming from the button", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Stop streaming" }))
    expect(screen.getByText("1.2s · 3 sources")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Resume streaming" }))
    expect(screen.getByText("scoring relevance")).toBeTruthy()
  })
})
