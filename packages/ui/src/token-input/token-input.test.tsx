import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TokenInput } from "./token-input"

afterEach(cleanup)

describe("TokenInput", () => {
  it("adds a token on Enter", () => {
    const onTokensChange = vi.fn()
    render(<TokenInput label="Tokens" defaultTokens={[]} onTokensChange={onTokensChange} />)
    const input = screen.getByLabelText("Tokens")
    fireEvent.change(input, { target: { value: "alpha" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onTokensChange).toHaveBeenCalledWith(["alpha"])
  })

  it("pops the last token on Backspace with an empty draft", () => {
    const onTokensChange = vi.fn()
    render(<TokenInput label="Tokens" defaultTokens={["a", "b"]} onTokensChange={onTokensChange} />)
    fireEvent.keyDown(screen.getByLabelText("Tokens"), { key: "Backspace" })
    expect(onTokensChange).toHaveBeenCalledWith(["a"])
  })

  it("removes a token via its chip button", () => {
    render(<TokenInput label="Tokens" defaultTokens={["keep", "drop"]} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove drop" }))
    expect(screen.queryByText("drop")).toBeNull()
  })
})
