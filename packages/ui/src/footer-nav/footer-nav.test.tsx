import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FooterNav } from "./footer-nav"
import type { FooterNavColumn } from "./footer-nav.types"
import Example from "./examples/footer-nav"

const columns: FooterNavColumn[] = [
  {
    id: "product",
    label: "Product",
    links: [
      { id: "features", label: "Features", href: "/features" },
      { id: "pricing", label: "Pricing", href: "/pricing", active: true },
    ],
  },
  {
    id: "company",
    label: "Company",
    links: [{ id: "about", label: "About", href: "/about" }],
  },
]


/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts);
   this lets a living-example test observe the motion-allowed loop without
   touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

describe("FooterNav", () => {
  it("renders labelled columns with real anchors", () => {
    render(<FooterNav columns={columns} />)
    expect(screen.getByRole("navigation", { name: "Footer" })).toBeTruthy()
    expect(screen.getByText("Product")).toBeTruthy()
    expect(screen.getByRole("link", { name: "Features" }).getAttribute("href")).toBe(
      "/features",
    )
  })

  it("marks the active link with aria-current=page", () => {
    render(<FooterNav columns={columns} />)
    expect(screen.getByRole("link", { name: "Pricing" }).getAttribute("aria-current")).toBe(
      "page",
    )
    expect(screen.getByRole("link", { name: "About" }).getAttribute("aria-current")).toBeNull()
  })

  it("falls back to a flat item list", () => {
    render(<FooterNav items={columns[1].links} layout="inline" />)
    expect(screen.getByRole("link", { name: "About" })).toBeTruthy()
    expect(screen.queryByText("Company")).toBeNull()
  })

  it("reports clicks through onNavigate", () => {
    const onNavigate = vi.fn()
    render(<FooterNav columns={columns} onNavigate={onNavigate} />)
    fireEvent.click(screen.getByRole("link", { name: "Features" }))
    expect(onNavigate).toHaveBeenCalledOnce()
    expect(onNavigate.mock.calls[0]?.[0].id).toBe("features")
  })

  it("marks the active link with a brand dot and a 44px touch target", () => {
    render(<FooterNav columns={columns} />)
    const active = screen.getByRole("link", { name: "Pricing" })
    expect(active.querySelector(".bg-brand")).toBeTruthy()
    expect(active.className).toContain("min-h-11")
    expect(active.className).toContain("focus-visible:ring-3")
    expect(screen.getByRole("link", { name: "Features" }).querySelector(".bg-brand")).toBeNull()
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("cycles the active link every 2.6s", () => {
      vi.useFakeTimers()
      const motionSpy = motionEnabled()
      render(<Example />)
      motionSpy.mockRestore()
      expect(screen.getByText(/ACTIVE \/ PRICING/)).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText(/ACTIVE \/ CHANGELOG/)).toBeTruthy()
      expect(screen.getByRole("link", { name: "Changelog" }).getAttribute("aria-current")).toBe(
        "page",
      )
    })
  })
})
