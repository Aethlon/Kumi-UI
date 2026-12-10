import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { WordCount } from "./word-count"

afterEach(cleanup)

describe("WordCount", () => {
  it("computes words, characters, and read time from the value", () => {
    render(<WordCount value="Hello brave new world" />)
    expect(screen.getByText("4 words")).toBeTruthy()
    expect(screen.getByText("21 chars")).toBeTruthy()
    expect(screen.getByText("< 1 min read")).toBeTruthy()
    expect(screen.getByRole("status").getAttribute("aria-label")).toBe("4 words, 21 chars, < 1 min read")
  })

  it("rounds long text up to whole reading minutes", () => {
    const text = Array.from({ length: 450 }, () => "word").join(" ")
    render(<WordCount value={text} wordsPerMinute={200} />)
    expect(screen.getByText("450 words")).toBeTruthy()
    expect(screen.getByText("3 min read")).toBeTruthy()
  })

  it("flags over-limit counts and honours section toggles", () => {
    const { rerender } = render(<WordCount value="one two three four" maxWords={2} maxCharacters={5} />)
    expect(screen.getByText("4 words / 2")).toBeTruthy()
    expect(screen.getByText("18 chars / 5")).toBeTruthy()
    expect(screen.getByRole("status").getAttribute("data-over-limit")).toBe("true")
    rerender(<WordCount value="hello" showCharacters={false} showReadTime={false} />)
    expect(screen.getByText("1 word")).toBeTruthy()
    expect(screen.queryByText(/chars/)).toBeNull()
    expect(screen.queryByText(/read/)).toBeNull()
  })

  it("handles empty text", () => {
    render(<WordCount value="" />)
    expect(screen.getByText("0 words")).toBeTruthy()
    expect(screen.getByText("0 chars")).toBeTruthy()
    expect(screen.getByText("0 sec read")).toBeTruthy()
  })
})
