import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EmbedCard } from "./embed-card"
import type { EmbedLink } from "./embed-card.types"
import Example from "./examples/embed-card"

const LINK: EmbedLink = {
  id: "kumi-repo",
  url: "https://github.com/Aethlon/Kumi-UI",
  title: "Aethlon/Kumi-UI",
  description: "Obsidian-matte generative components, semantic tokens, and eased-tween motion.",
  provider: "code",
}

describe("embed-card", () => {
  it("renders host + path, title, description and provider badge", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="embed-card"]')).toBeTruthy()
    expect(screen.getByText("Relay notes: shipping calmer embeds")).toBeTruthy()
    expect(screen.getByText("example.com/journal/relay-notes")).toBeTruthy()
    expect(screen.getByText("github.com/Aethlon/Kumi-UI")).toBeTruthy()
    expect(screen.getByText("CODE")).toBeTruthy()
    expect(screen.getByText("VIDEO")).toBeTruthy()
    expect(
      screen.getByText(/A link preview should say where it goes/)
    ).toBeTruthy()
  })

  it("copies the link url and flips the button to Copied", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    })

    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Copy link to Aethlon\/Kumi-UI/ }))

    expect(await screen.findByText("Copied")).toBeTruthy()
    expect(writeText).toHaveBeenCalledWith("https://github.com/Aethlon/Kumi-UI")
    expect(screen.getByText(/Copied https:\/\/github\.com\/Aethlon\/Kumi-UI/)).toBeTruthy()
  })

  it("filters cards by provider", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Video" }))
    expect(screen.getByText("Relay walkthrough (03:12)")).toBeTruthy()
    expect(screen.queryByText("Aethlon/Kumi-UI")).toBeNull()
  })

  it("fires onOpen through the external-open button", () => {
    const onOpen = vi.fn()
    render(<EmbedCard link={LINK} onOpen={onOpen} />)
    fireEvent.click(screen.getByRole("button", { name: /Open Aethlon\/Kumi-UI$/ }))
    expect(onOpen).toHaveBeenCalledWith(LINK)
  })

  it("renders a new-tab anchor when no onOpen handler is given", () => {
    render(<EmbedCard link={LINK} />)
    const anchor = screen.getByRole("link", { name: /Open Aethlon\/Kumi-UI in a new tab/ })
    expect(anchor.getAttribute("href")).toBe("https://github.com/Aethlon/Kumi-UI")
    expect(anchor.getAttribute("target")).toBe("_blank")
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    for (const element of container.querySelectorAll("[aria-labelledby],[aria-describedby]")) {
      for (const attr of ["aria-labelledby", "aria-describedby"] as const) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          expect(document.getElementById(id), `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})
