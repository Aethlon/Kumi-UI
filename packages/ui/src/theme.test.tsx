import "@testing-library/jest-dom/vitest"
import { StrictMode } from "react"

import { fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it } from "vitest"

import { ThemeProvider, useTheme } from "./theme"

const THEME_KEY = "kumi-theme"

function Probe() {
  const { theme, toggleTheme } = useTheme()
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <button type="button" onClick={toggleTheme}>
        toggle
      </button>
    </div>
  )
}

function renderProvider() {
  return render(
    <StrictMode>
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    </StrictMode>,
  )
}

describe("ThemeProvider persistence", () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove("light")
    delete document.documentElement.dataset.theme
  })

  it("keeps a stored light theme through StrictMode mount", () => {
    window.localStorage.setItem(THEME_KEY, "light")

    renderProvider()

    expect(screen.getByTestId("theme")).toHaveTextContent("light")
    expect(document.documentElement.classList.contains("light")).toBe(true)
    expect(document.documentElement.dataset.theme).toBe("light")
    expect(window.localStorage.getItem(THEME_KEY)).toBe("light")
  })

  it("persists a toggle to dark across remount (reload simulation)", () => {
    window.localStorage.setItem(THEME_KEY, "light")

    const first = renderProvider()
    fireEvent.click(screen.getByRole("button", { name: "toggle" }))

    expect(screen.getByTestId("theme")).toHaveTextContent("dark")
    expect(document.documentElement.classList.contains("light")).toBe(false)
    expect(document.documentElement.dataset.theme).toBe("dark")
    expect(window.localStorage.getItem(THEME_KEY)).toBe("dark")

    first.unmount()
    renderProvider()

    expect(screen.getByTestId("theme")).toHaveTextContent("dark")
    expect(document.documentElement.classList.contains("light")).toBe(false)
    expect(document.documentElement.dataset.theme).toBe("dark")
    expect(window.localStorage.getItem(THEME_KEY)).toBe("dark")
  })
})
