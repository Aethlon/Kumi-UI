import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TestimonialBlock } from "./testimonial-block"
import type { Testimonial } from "./testimonial-block.types"
import Example from "./examples/testimonial-block"

const TESTIMONIALS: Testimonial[] = [
  {
    id: "maya",
    quote: "We replaced four status meetings with one shared board.",
    name: "Maya Chen",
    role: "Product Lead, Northwind",
    rating: 5,
    tag: "Verified",
  },
  {
    id: "jonas",
    quote: "Onboarding dropped from days to an afternoon.",
    name: "Jonas Weber",
    role: "Engineering Manager, Helix",
    rating: 4,
  },
]

function gridOf(container: HTMLElement) {
  return container.querySelector('[data-slot="testimonial-block-grid"]')
}

describe("TestimonialBlock", () => {
  it("renders heading, quotes, names, and roles", () => {
    render(
      <TestimonialBlock
        eyebrow="Customer stories"
        title="Teams that run calmer"
        testimonials={TESTIMONIALS}
      />,
    )

    expect(screen.getByRole("heading", { name: "Teams that run calmer" })).toBeTruthy()
    expect(screen.getByText(/We replaced four status meetings with one shared board\./)).toBeTruthy()
    expect(screen.getByText(/Onboarding dropped from days to an afternoon\./)).toBeTruthy()
    expect(screen.getByText("Maya Chen")).toBeTruthy()
    expect(screen.getByText("Product Lead, Northwind")).toBeTruthy()
    expect(screen.getByText("Jonas Weber")).toBeTruthy()
    expect(screen.getByText("Engineering Manager, Helix")).toBeTruthy()
  })

  it("exposes the section, cards, and avatar rows via data-slots", () => {
    const { container } = render(<TestimonialBlock testimonials={TESTIMONIALS} />)

    expect(container.querySelector('[data-slot="testimonial-block"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="testimonial-block-card"]')).toHaveLength(2)
    expect(container.querySelectorAll('[data-slot="avatar"]')).toHaveLength(2)
  })

  it("labels the star row for assistive tech and shows the tag badge", () => {
    render(<TestimonialBlock testimonials={TESTIMONIALS} />)

    expect(screen.getByRole("img", { name: "5 out of 5 stars from Maya Chen" })).toBeTruthy()
    expect(screen.getByRole("img", { name: "4 out of 5 stars from Jonas Weber" })).toBeTruthy()
    expect(screen.getByText("Verified")).toBeTruthy()
  })

  it("summarises finite ratings in dotmatrix meta", () => {
    render(<TestimonialBlock testimonials={TESTIMONIALS} />)

    expect(screen.getByText("4.5 AVG · 2 RATINGS")).toBeTruthy()
  })

  it("defaults to a responsive grid that is a single column on mobile", () => {
    const { container } = render(<TestimonialBlock testimonials={TESTIMONIALS} />)
    const grid = gridOf(container)

    expect(grid?.className).toContain("grid-cols-1")
    expect(grid?.className).toContain("sm:grid-cols-2")
    expect(grid?.className).toContain("lg:grid-cols-3")
  })

  it("collapses to one column at every width in list layout", () => {
    const { container } = render(
      <TestimonialBlock testimonials={TESTIMONIALS} layout="list" columns="3" />,
    )
    const grid = gridOf(container)

    expect(grid?.className).toContain("grid-cols-1")
    expect(grid?.className).toContain("sm:grid-cols-1")
    expect(grid?.className).not.toContain("sm:grid-cols-2")
    expect(grid?.className).not.toContain("lg:grid-cols-3")
  })

  it("honours the columns variant in grid layout", () => {
    const { container } = render(
      <TestimonialBlock testimonials={TESTIMONIALS} columns="2" />,
    )
    const grid = gridOf(container)

    expect(grid?.className).toContain("sm:grid-cols-2")
    expect(grid?.className).toContain("lg:grid-cols-2")
    expect(grid?.className).not.toContain("lg:grid-cols-3")
  })

  it("highlights exactly the featured testimonial", () => {
    const { container } = render(
      <TestimonialBlock testimonials={TESTIMONIALS} highlightedId="jonas" />,
    )

    const featured = container.querySelector('[data-testimonial-id="jonas"]')
    const plain = container.querySelector('[data-testimonial-id="maya"]')

    expect(featured?.getAttribute("data-highlighted")).toBe("true")
    expect(featured?.className).toContain("border-brand/60")
    expect(featured?.className).toContain("transition-[background-color,border-color]")
    expect(featured?.className).not.toContain("hover:-translate-y")
    expect(featured?.textContent).toContain("Featured")
    expect(plain?.getAttribute("data-highlighted")).toBeNull()
  })

  it("renders an empty state when there are no testimonials or children", () => {
    const { container } = render(<TestimonialBlock />)

    expect(container.querySelector('[data-slot="testimonial-block-empty"]')).toBeTruthy()
    expect(screen.getByText("No testimonials yet.")).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(
      <TestimonialBlock title="Teams that run calmer" testimonials={TESTIMONIALS} />,
    )
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})

describe("TestimonialBlockExample", () => {
  it("stages the grid in once and starts in the reduced-motion static state", () => {
    const { container } = render(<Example />)
    const shell = container.querySelector("[data-autoplay]")
    const grid = gridOf(container)

    expect(grid?.className).toContain("s02-list-in")
    expect(grid?.className).toContain("lg:grid-cols-3")
    expect(shell?.getAttribute("data-autoplay")).toBe("static")
    expect(
      container.querySelector('[data-testimonial-id="maya"]')?.getAttribute("data-highlighted"),
    ).toBe("true")
  })

  it("hands over permanently on the first pointer press", () => {
    const { container } = render(<Example />)
    const shell = container.querySelector("[data-autoplay]") as HTMLElement

    fireEvent.pointerDown(shell)

    expect(shell.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("advances the featured card on the calm loop tick", () => {
    /* jsdom reports reduced motion by default; allow motion for this tick. */
    const motion = vi.spyOn(window, "matchMedia").mockImplementation(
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
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
        "on",
      )

      expect(
        container
          .querySelector('[data-testimonial-id="maya"]')
          ?.getAttribute("data-highlighted"),
      ).toBe("true")

      act(() => {
        vi.advanceTimersByTime(2600)
      })

      expect(
        container
          .querySelector('[data-testimonial-id="jonas"]')
          ?.getAttribute("data-highlighted"),
      ).toBe("true")
      expect(
        container.querySelector('[data-testimonial-id="maya"]')?.getAttribute("data-highlighted"),
      ).toBeNull()
    } finally {
      vi.useRealTimers()
      motion.mockRestore()
    }
  })
})
