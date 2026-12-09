import { createElement } from "react"
import {
  type Icon as PhosphorIconComponent,
  type IconProps as PhosphorIconProps,
  type IconWeight,
  CaretDown,
  CaretLeft,
  CaretRight,
  CaretUp,
  Check,
  CheckCircle,
  CircleNotch,
  Copy,
  DotsThree,
  Info,
  MagnifyingGlass,
  Minus,
  Sidebar,
  SidebarSimple,
  Warning,
  X,
  XCircle,
} from "@phosphor-icons/react"

/**
 * @kumi/icons — the single icon surface for Kumi.
 *
 * Every wrapper applies the same three defaults:
 *
 * - `size` **16** when none is passed. 16px is the control-icon size; the
 *   surrounding control (button, input, menu row) owns the box and its flex
 *   centering, so the icon never needs a manual offset.
 * - `weight="light"`. This is the Kumi stroke: it replaces the former
 *   Hugeicons `strokeWidth={1.2}` look. Pass `weight` explicitly only for
 *   deliberate emphasis (e.g. `fill` for a solid state glyph).
 * - `color="currentColor"`. Icons inherit the surrounding text color; tint
 *   with a semantic token utility (`text-muted-foreground`, `text-brand`),
 *   never a hex or a Tailwind palette class.
 *
 * Alignment inside controls (8pt grid):
 * - Render the icon as a **direct child** of the control and let the
 *   control's `inline-flex items-center justify-center` box center it.
 * - When the icon sits beside a text label inside `Button`, pass
 *   `data-icon="inline-start"` or `data-icon="inline-end"`. The button's
 *   gap and hover-nudge rules key off that attribute.
 * - Never add manual `translate-*`, negative margins or magic offsets to
 *   compensate — the geometry is already optical because a 16px glyph sits
 *   in a >=32px (md) or >=24px (xs) target.
 */
export type IconProps = Omit<PhosphorIconProps, "ref"> & {
  /**
   * Legacy Hugeicons-era prop. It is mapped explicitly to a Phosphor weight
   * (see `weightFromStrokeWidth`) and ignored when `weight` is also given.
   */
  strokeWidth?: string | number
}

/** Control-icon size used when a caller passes no `size`. */
export const DEFAULT_ICON_SIZE = 16

/**
 * Explicit legacy `strokeWidth` → Phosphor `weight` mapping so old call
 * sites keep their visual weight without a hidden scale factor:
 *
 *      <= 1    → "thin"
 *     (1, 1.5] → "light"   (the Kumi default: former strokeWidth 1.2)
 *     (1.5, 2] → "regular"
 *      > 2     → "bold"
 *
 * Non-numeric values (e.g. `"1em"`) fall through to the default weight.
 */
function weightFromStrokeWidth(
  strokeWidth: string | number | undefined
): IconWeight | undefined {
  if (strokeWidth === undefined) return undefined
  const value =
    typeof strokeWidth === "number" ? strokeWidth : Number.parseFloat(strokeWidth)
  if (!Number.isFinite(value)) return undefined
  if (value <= 1) return "thin"
  if (value <= 1.5) return "light"
  if (value <= 2) return "regular"
  return "bold"
}

/** Resolve the effective weight: explicit `weight` wins, then legacy `strokeWidth`, then light. */
export function resolveIconWeight(
  weight: IconWeight | undefined,
  strokeWidth: string | number | undefined
): IconWeight {
  return weight ?? weightFromStrokeWidth(strokeWidth) ?? "light"
}

export function makeIcon(Source: PhosphorIconComponent) {
  return function Icon({
    strokeWidth,
    weight,
    color = "currentColor",
    size = DEFAULT_ICON_SIZE,
    ...props
  }: IconProps) {
    return createElement(Source, {
      size,
      weight: resolveIconWeight(weight, strokeWidth),
      color,
      ...props,
    })
  }
}

/* Compat shim: lets callers that rendered a Hugeicons icon component via
   the former `HugeiconsIcon {icon, size, strokeWidth}` API keep compiling.
   `strokeWidth` is mapped to a weight with the same explicit table as
   `makeIcon` — it is never forwarded to the DOM. */
export function HugeiconsIcon({
  icon: Source,
  strokeWidth,
  weight,
  color = "currentColor",
  size = DEFAULT_ICON_SIZE,
  ...props
}: { icon: PhosphorIconComponent } & IconProps) {
  return createElement(Source, {
    size,
    weight: resolveIconWeight(weight, strokeWidth),
    color,
    ...props,
  })
}

export type { IconProps as SystemIconProps }

export const XIcon = makeIcon(X)
export const CheckIcon = makeIcon(Check)
export const SearchIcon = makeIcon(MagnifyingGlass)
export const Loader2Icon = makeIcon(CircleNotch)
export const CircleCheckIcon = makeIcon(CheckCircle)
export const InfoIcon = makeIcon(Info)
export const TriangleAlertIcon = makeIcon(Warning)
export const OctagonXIcon = makeIcon(XCircle)
export const ChevronDownIcon = makeIcon(CaretDown)
export const ChevronUpIcon = makeIcon(CaretUp)
export const ChevronLeftIcon = makeIcon(CaretLeft)
export const ChevronRightIcon = makeIcon(CaretRight)
export const MoreHorizontalIcon = makeIcon(DotsThree)
export const MinusIcon = makeIcon(Minus)
export const PanelLeftCloseIcon = makeIcon(SidebarSimple)
export const PanelLeftOpenIcon = makeIcon(Sidebar)
/* Highest-frequency icon missing from the wrapper (15 direct imports at
   audit time). Add more only as their direct-import use is retired. */
export const CopyIcon = makeIcon(Copy)
