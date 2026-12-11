import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  IconProvider,
  InfoIcon,
  SearchIcon,
  SparkleIcon,
  TriangleAlertIcon,
  XIcon,
  FALLBACK_ICON_NAME,
  defaultIconPack,
  phosphorFillPack,
  phosphorLightPack,
  phosphorPack,
  resolveIcon,
  useIconPack,
  type IconPack,
  type SemanticIconName,
} from "./index"

function CustomCopyGlyph() {
  return <span data-testid="custom-copy-glyph" />
}

const customPack: IconPack = {
  id: "custom-test",
  name: "Custom Test Pack",
  icons: { ...defaultIconPack.icons, copy: CustomCopyGlyph },
}

function CopyProbe() {
  const pack = useIconPack()
  const CopyGlyph = resolveIcon("copy", pack)
  return <CopyGlyph aria-hidden />
}

function PackIdProbe() {
  const pack = useIconPack()
  return <span>{pack.id}</span>
}

describe("@kumi/icons pack resolution", () => {
  it("resolves every semantic name in the default pack to a component", () => {
    const names = Object.keys(defaultIconPack.icons) as SemanticIconName[]
    expect(names.length).toBeGreaterThan(0)
    for (const name of names) {
      expect(resolveIcon(name), name).toBe(defaultIconPack.icons[name])
      expect(resolveIcon(name, defaultIconPack), name).toBe(defaultIconPack.icons[name])
    }
  })

  it("keeps the named exports identical to the default pack glyphs", () => {
    expect(defaultIconPack).toBe(phosphorLightPack)
    expect(defaultIconPack).toBe(phosphorPack)
    expect(resolveIcon("x")).toBe(XIcon)
    expect(resolveIcon("check")).toBe(CheckIcon)
    expect(resolveIcon("search")).toBe(SearchIcon)
    expect(resolveIcon("copy")).toBe(CopyIcon)
    expect(resolveIcon("warning")).toBe(TriangleAlertIcon)
    expect(resolveIcon("info")).toBe(InfoIcon)
    expect(resolveIcon("chevron-down")).toBe(ChevronDownIcon)
    expect(resolveIcon("sparkle")).toBe(SparkleIcon)
  })

  it("ships a fill pack with the same semantic vocabulary but distinct glyphs", () => {
    expect(phosphorFillPack.id).toBe("phosphor-fill")
    expect(Object.keys(phosphorFillPack.icons).sort()).toEqual(
      Object.keys(defaultIconPack.icons).sort()
    )
    for (const name of Object.keys(defaultIconPack.icons) as SemanticIconName[]) {
      expect(phosphorFillPack.icons[name], name).not.toBe(defaultIconPack.icons[name])
      expect(resolveIcon(name, phosphorFillPack), name).toBe(phosphorFillPack.icons[name])
    }
  })

  it("renders the default glyphs with no provider", () => {
    const { container } = render(<CheckIcon aria-hidden />)
    expect(container.querySelector("svg")).toBeTruthy()
  })

  it("switches the resolved glyph when the provider pack changes", () => {
    render(
      <IconProvider pack={customPack}>
        <CopyProbe />
      </IconProvider>
    )
    expect(screen.getByTestId("custom-copy-glyph")).toBeTruthy()
  })

  it("uses the default pack outside a provider and lets nested providers override", () => {
    render(<PackIdProbe />)
    expect(screen.getByText("phosphor-light")).toBeTruthy()

    render(
      <IconProvider pack={phosphorFillPack}>
        <PackIdProbe />
        <IconProvider pack={customPack}>
          <PackIdProbe />
        </IconProvider>
      </IconProvider>
    )
    expect(screen.getByText("phosphor-fill")).toBeTruthy()
    expect(screen.getByText("custom-test")).toBeTruthy()
  })

  it("falls back to a safe default for unknown names", () => {
    expect(resolveIcon("not-a-real-icon")).toBe(InfoIcon)
    expect(resolveIcon("not-a-real-icon", phosphorFillPack)).toBe(
      phosphorFillPack.icons[FALLBACK_ICON_NAME]
    )
    expect(resolveIcon("not-a-real-icon", customPack)).toBe(customPack.icons.info)
  })

  it("falls back to the default pack glyph when an adapter pack omits a name", () => {
    const partialPack = {
      id: "partial",
      name: "Partial",
      icons: { copy: CustomCopyGlyph },
    } as unknown as IconPack
    expect(resolveIcon("copy", partialPack)).toBe(CustomCopyGlyph)
    expect(resolveIcon("search", partialPack)).toBe(SearchIcon)
    expect(resolveIcon("not-a-real-icon", partialPack)).toBe(InfoIcon)
  })
})
