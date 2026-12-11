import { createContext, createElement, useContext } from "react"
import type { ComponentType, ReactNode } from "react"
import {
  type Icon as PhosphorIconComponent,
  type IconProps as PhosphorIconProps,
  type IconWeight,
  Anchor,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ArrowsClockwise,
  Bell,
  Brain,
  CaretDown,
  CaretLeft,
  CaretRight,
  CaretUp,
  Check,
  CheckCircle,
  CircleNotch,
  Compass,
  Copy,
  CreditCard,
  DotsThree,
  FileText,
  FolderOpen,
  FrameCorners,
  Gear,
  GitBranch,
  Globe,
  Info,
  Lightning,
  Lightbulb,
  ListBullets,
  MagnifyingGlass,
  Minus,
  Moon,
  Plus,
  Pulse,
  Rocket,
  Sidebar,
  SidebarSimple,
  SignOut,
  Sparkle,
  SquaresFour,
  Stack,
  Star,
  Sun,
  Trash,
  Tray,
  TreeStructure,
  User,
  UserPlus,
  Warning,
  X,
  XCircle,
} from "@phosphor-icons/react"

/**
 * @kumi/icons — the single icon surface for Kumi, swappable by pack.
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
 *
 * ## Swappable packs
 *
 * Consumers are no longer bound to Phosphor. Wrap the app (or a subtree)
 * in `IconProvider` with any `IconPack` and components that resolve their
 * glyphs through `useIconPack()` + `resolveIcon(name, pack)` render that
 * pack instead. With no provider — or with `defaultIconPack` — output is
 * byte-for-byte the Phosphor light glyphs this module has always shipped:
 * every pre-existing named export (`CheckIcon`, `ChevronDownIcon`, …)
 * still works unchanged and is literally `defaultIconPack.icons[<name>]`.
 *
 * A real third-party pack needs no Kumi code: implement the mapping from
 * `SemanticIconName` to components accepting our `IconProps` (wrapping the
 * foreign glyph, mapping or ignoring `weight`/`strokeWidth` as its API
 * requires), then pass `{ id, name, icons }` to `IconProvider`. For
 * example a Lucide adapter only has to provide one wrapper per semantic
 * name — components never see Lucide types. This module ships two packs
 * built on the same Phosphor sources to prove the seam: the default
 * Phosphor Light pack and a Phosphor Fill pack (same glyphs, fill weight
 * unless a caller passes `weight` explicitly).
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

/**
 * Resolve the effective weight: explicit `weight` wins, then legacy
 * `strokeWidth`, then `defaultWeight` ("light" unless a pack — e.g.
 * Phosphor Fill — supplies its own default).
 */
export function resolveIconWeight(
  weight: IconWeight | undefined,
  strokeWidth: string | number | undefined,
  defaultWeight: IconWeight = "light"
): IconWeight {
  return weight ?? weightFromStrokeWidth(strokeWidth) ?? defaultWeight
}

export function makeIcon(Source: PhosphorIconComponent, defaultWeight: IconWeight = "light") {
  return function Icon({
    strokeWidth,
    weight,
    color = "currentColor",
    size = DEFAULT_ICON_SIZE,
    ...props
  }: IconProps) {
    return createElement(Source, {
      size,
      weight: resolveIconWeight(weight, strokeWidth, defaultWeight),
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

/**
 * Semantic glyph names — the stable vocabulary components resolve against.
 * Names describe the glyph's job (Lucide-style), not the Phosphor source:
 * `warning` is Phosphor `Warning`, `inbox` is `Tray`, `settings` is `Gear`,
 * `layout-grid` is `SquaresFour`, `zap` is `Lightning`, `activity` is
 * `Pulse`, `refresh-cw` is `ArrowsClockwise`, `list` is `ListBullets`,
 * `layers` is `Stack`, `log-out` is `SignOut`, `list-tree` is
 * `TreeStructure`, `frame` is `FrameCorners`, and `circle-x` is `XCircle`
 * (the pre-existing `OctagonXIcon` export name is kept for compatibility).
 */
export type SemanticIconName =
  | "x"
  | "check"
  | "search"
  | "loader"
  | "circle-check"
  | "info"
  | "warning"
  | "circle-x"
  | "chevron-down"
  | "chevron-up"
  | "chevron-left"
  | "chevron-right"
  | "more-horizontal"
  | "minus"
  | "panel-left-close"
  | "panel-left-open"
  | "copy"
  | "plus"
  | "arrow-right"
  | "arrow-up-right"
  | "arrow-down-right"
  | "sparkle"
  | "moon"
  | "sun"
  | "layout-grid"
  | "inbox"
  | "brain"
  | "lightbulb"
  | "frame"
  | "bell"
  | "list"
  | "layers"
  | "user"
  | "activity"
  | "refresh-cw"
  | "git-branch"
  | "zap"
  | "star"
  | "file-text"
  | "folder-open"
  | "trash"
  | "anchor"
  | "compass"
  | "globe"
  | "rocket"
  | "credit-card"
  | "settings"
  | "log-out"
  | "user-plus"
  | "list-tree"

/** A glyph component as packs provide it: our `IconProps`, `currentColor` + size 16 by default. */
export type IconComponent = ComponentType<IconProps>

/**
 * One swappable icon pack. Implementing a pack is implementing this
 * mapping — nothing else. `icons` is keyed by every `SemanticIconName`;
 * at runtime a partial mapping still resolves (missing names fall back
 * through `resolveIcon`), but the type requires the full record so a
 * consumer pack cannot silently ship half a vocabulary.
 */
export interface IconPack {
  id: string
  name: string
  icons: Record<SemanticIconName, IconComponent>
}

/** Semantic name used when a name is unknown to the active (and default) pack. */
export const FALLBACK_ICON_NAME: SemanticIconName = "info"

/** Phosphor source per semantic name — the single table both shipped packs are built from. */
const phosphorSources: Record<SemanticIconName, PhosphorIconComponent> = {
  x: X,
  check: Check,
  search: MagnifyingGlass,
  loader: CircleNotch,
  "circle-check": CheckCircle,
  info: Info,
  warning: Warning,
  "circle-x": XCircle,
  "chevron-down": CaretDown,
  "chevron-up": CaretUp,
  "chevron-left": CaretLeft,
  "chevron-right": CaretRight,
  "more-horizontal": DotsThree,
  minus: Minus,
  "panel-left-close": SidebarSimple,
  "panel-left-open": Sidebar,
  copy: Copy,
  plus: Plus,
  "arrow-right": ArrowRight,
  "arrow-up-right": ArrowUpRight,
  "arrow-down-right": ArrowDownRight,
  sparkle: Sparkle,
  moon: Moon,
  sun: Sun,
  "layout-grid": SquaresFour,
  inbox: Tray,
  brain: Brain,
  lightbulb: Lightbulb,
  frame: FrameCorners,
  bell: Bell,
  list: ListBullets,
  layers: Stack,
  user: User,
  activity: Pulse,
  "refresh-cw": ArrowsClockwise,
  "git-branch": GitBranch,
  zap: Lightning,
  star: Star,
  "file-text": FileText,
  "folder-open": FolderOpen,
  trash: Trash,
  anchor: Anchor,
  compass: Compass,
  globe: Globe,
  rocket: Rocket,
  "credit-card": CreditCard,
  settings: Gear,
  "log-out": SignOut,
  "user-plus": UserPlus,
  "list-tree": TreeStructure,
}

/**
 * Build a full Phosphor pack at one default weight ("light" for the
 * shipped default). Explicit caller `weight`/`strokeWidth` still wins —
 * only the pack default changes.
 */
export function createPhosphorPack(
  id: string,
  name: string,
  defaultWeight: IconWeight = "light"
): IconPack {
  const icons = {} as Record<SemanticIconName, IconComponent>
  for (const semanticName of Object.keys(phosphorSources) as SemanticIconName[]) {
    icons[semanticName] = makeIcon(phosphorSources[semanticName], defaultWeight)
  }
  return { id, name, icons }
}

/** The default pack: Phosphor at `weight="light"`. Every named export below is one of its glyphs. */
export const phosphorLightPack: IconPack = createPhosphorPack(
  "phosphor-light",
  "Phosphor Light"
)

/** Same glyphs as the default pack, at fill weight unless a caller passes `weight` explicitly. */
export const phosphorFillPack: IconPack = createPhosphorPack(
  "phosphor-fill",
  "Phosphor Fill",
  "fill"
)

/** The pack used when no `IconProvider` is present. Alias of `phosphorLightPack`. */
export const defaultIconPack: IconPack = phosphorLightPack

/** Alias of `phosphorLightPack` / `defaultIconPack`. */
export const phosphorPack: IconPack = phosphorLightPack

const IconPackContext = createContext<IconPack>(defaultIconPack)

export interface IconProviderProps {
  pack: IconPack
  children?: ReactNode
}

/**
 * Activate `pack` for a subtree. Components inside read it via
 * `useIconPack()`; nested providers override outer ones for their subtree.
 */
export function IconProvider({ pack, children }: IconProviderProps) {
  return createElement(IconPackContext.Provider, { value: pack }, children)
}

export { IconPackContext }

/** The active pack, or `defaultIconPack` (Phosphor Light) outside any provider. */
export function useIconPack(): IconPack {
  return useContext(IconPackContext)
}

/**
 * Resolve a semantic name against a pack (defaults to the active-pack
 * convention: pass `useIconPack()`'s result, or omit for the default).
 *
 * Fallback chain, so resolution never yields `undefined`:
 * active pack's glyph → default pack's glyph for the same name (covers
 * partial/adapter packs) → the pack's `info` glyph → the default pack's
 * `info` glyph for a name unknown to both.
 */
export function resolveIcon(
  name: SemanticIconName | (string & {}),
  pack: IconPack = defaultIconPack
): IconComponent {
  const icons = pack?.icons ?? defaultIconPack.icons
  const direct = icons[name as SemanticIconName]
  if (direct) return direct
  const fromDefault = defaultIconPack.icons[name as SemanticIconName]
  if (fromDefault) return fromDefault
  return icons[FALLBACK_ICON_NAME] ?? defaultIconPack.icons[FALLBACK_ICON_NAME]
}

/* Named exports — each is exactly the default pack's glyph, so existing
   imports render identically whether or not a provider is present. */
export const XIcon = phosphorLightPack.icons.x
export const CheckIcon = phosphorLightPack.icons.check
export const SearchIcon = phosphorLightPack.icons.search
export const Loader2Icon = phosphorLightPack.icons.loader
export const CircleCheckIcon = phosphorLightPack.icons["circle-check"]
export const InfoIcon = phosphorLightPack.icons.info
export const TriangleAlertIcon = phosphorLightPack.icons.warning
export const OctagonXIcon = phosphorLightPack.icons["circle-x"]
export const ChevronDownIcon = phosphorLightPack.icons["chevron-down"]
export const ChevronUpIcon = phosphorLightPack.icons["chevron-up"]
export const ChevronLeftIcon = phosphorLightPack.icons["chevron-left"]
export const ChevronRightIcon = phosphorLightPack.icons["chevron-right"]
export const MoreHorizontalIcon = phosphorLightPack.icons["more-horizontal"]
export const MinusIcon = phosphorLightPack.icons.minus
export const PanelLeftCloseIcon = phosphorLightPack.icons["panel-left-close"]
export const PanelLeftOpenIcon = phosphorLightPack.icons["panel-left-open"]
/* Highest-frequency icon missing from the wrapper (15 direct imports at
   audit time). Add more only as their direct-import use is retired. */
export const CopyIcon = phosphorLightPack.icons.copy
export const PlusIcon = phosphorLightPack.icons.plus
export const ArrowRightIcon = phosphorLightPack.icons["arrow-right"]
export const ArrowUpRightIcon = phosphorLightPack.icons["arrow-up-right"]
export const ArrowDownRightIcon = phosphorLightPack.icons["arrow-down-right"]
export const SparkleIcon = phosphorLightPack.icons.sparkle
export const MoonIcon = phosphorLightPack.icons.moon
export const SunIcon = phosphorLightPack.icons.sun
export const LayoutGridIcon = phosphorLightPack.icons["layout-grid"]
export const InboxIcon = phosphorLightPack.icons.inbox
export const BrainIcon = phosphorLightPack.icons.brain
export const LightbulbIcon = phosphorLightPack.icons.lightbulb
export const FrameIcon = phosphorLightPack.icons.frame
export const BellIcon = phosphorLightPack.icons.bell
export const ListIcon = phosphorLightPack.icons.list
export const LayersIcon = phosphorLightPack.icons.layers
export const UserIcon = phosphorLightPack.icons.user
export const ActivityIcon = phosphorLightPack.icons.activity
export const RefreshCwIcon = phosphorLightPack.icons["refresh-cw"]
export const GitBranchIcon = phosphorLightPack.icons["git-branch"]
export const ZapIcon = phosphorLightPack.icons.zap
export const StarIcon = phosphorLightPack.icons.star
export const FileTextIcon = phosphorLightPack.icons["file-text"]
export const FolderOpenIcon = phosphorLightPack.icons["folder-open"]
export const TrashIcon = phosphorLightPack.icons.trash
export const AnchorIcon = phosphorLightPack.icons.anchor
export const CompassIcon = phosphorLightPack.icons.compass
export const GlobeIcon = phosphorLightPack.icons.globe
export const RocketIcon = phosphorLightPack.icons.rocket
export const CreditCardIcon = phosphorLightPack.icons["credit-card"]
export const SettingsIcon = phosphorLightPack.icons.settings
export const LogOutIcon = phosphorLightPack.icons["log-out"]
export const UserPlusIcon = phosphorLightPack.icons["user-plus"]
export const ListTreeIcon = phosphorLightPack.icons["list-tree"]
