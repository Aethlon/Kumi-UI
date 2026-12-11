import { createContext, createElement, useContext } from "react"
import type { ComponentType, ReactNode } from "react"
import {
  type Icon as PhosphorIconComponent,
  type IconProps as PhosphorIconProps,
  type IconWeight,
  Anchor,
  AppleLogo,
  Archive,
  ArrowBendDownRight,
  ArrowBendUpLeft,
  ArrowClockwise,
  ArrowCounterClockwise,
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowsClockwise,
  ArrowsCounterClockwise,
  ArrowsDownUp,
  ArrowsInSimple,
  ArrowsLeftRight,
  ArrowsOut,
  ArrowsOutSimple,
  ArrowSquareOut,
  ArrowUp,
  ArrowUpRight,
  ArrowUUpLeft,
  Article,
  At,
  Atom,
  BatteryCharging,
  Bell,
  BellRinging,
  BellSlash,
  Bookmark,
  BookmarkSimple,
  BookOpen,
  Books,
  BracketsCurly,
  Brain,
  Bug,
  Buildings,
  Calendar,
  CalendarBlank,
  CalendarCheck,
  Camera,
  CaretDown,
  CaretLeft,
  CaretRight,
  CaretUp,
  CaretUpDown,
  CellSignalHigh,
  ChartBar,
  ChartLine,
  ChartScatter,
  ChatCenteredText,
  ChatCircle,
  ChatsCircle,
  Check,
  CheckCircle,
  Checks,
  Circle,
  CircleDashed,
  CircleHalf,
  CircleNotch,
  Clock,
  ClockCountdown,
  ClockCounterClockwise,
  CloudCheck,
  CloudFog,
  Code,
  Coins,
  Command,
  Compass,
  Cookie,
  Copy,
  CopySimple,
  CornersIn,
  CornersOut,
  Cpu,
  CreditCard,
  Crop,
  Crosshair,
  Cube,
  CurrencyDollar,
  Cursor,
  Database,
  Desktop,
  DeviceMobile,
  DeviceTablet,
  DiceSix,
  DotsSixVertical,
  DotsThree,
  DotsThreeVertical,
  DownloadSimple,
  Drop,
  Envelope,
  EnvelopeSimple,
  Eraser,
  Export,
  Eye,
  EyeSlash,
  FastForward,
  File,
  FileCode,
  FileCsv,
  FileImage,
  FilePdf,
  FileText,
  FilmSlate,
  FilmStrip,
  Fingerprint,
  Fire,
  Flag,
  Flame,
  Flask,
  FlipHorizontal,
  FlipVertical,
  FloppyDisk,
  FlowArrow,
  Folder,
  FolderOpen,
  FolderSimple,
  FrameCorners,
  Funnel,
  FunnelSimple,
  Gauge,
  Gear,
  GearSix,
  GitBranch,
  GitCommit,
  GitDiff,
  GitFork,
  GithubLogo,
  GitMerge,
  GitPullRequest,
  Globe,
  GoogleLogo,
  GraduationCap,
  Graph,
  Hammer,
  Hand,
  HardDrive,
  HardDrives,
  Hash,
  Heart,
  Heartbeat,
  Hourglass,
  House,
  Image,
  Images,
  ImageSquare,
  Info,
  Intersect,
  Kanban,
  Key,
  Keyboard,
  Layout,
  Lifebuoy,
  Lightbulb,
  Lightning,
  Link,
  LinkBreak,
  LinkSimple,
  List,
  ListBullets,
  ListChecks,
  ListNumbers,
  Lock,
  LockKey,
  LockOpen,
  LockSimple,
  LockSimpleOpen,
  MagnifyingGlass,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  MapPin,
  MapTrifold,
  Megaphone,
  Microphone,
  Minus,
  MinusCircle,
  Moon,
  MusicNote,
  Newspaper,
  NotePencil,
  NotionLogo,
  Package,
  PaintBrush,
  Palette,
  Paperclip,
  PaperPlaneTilt,
  Pause,
  PencilLine,
  PencilSimple,
  PenNib,
  Percent,
  Phone,
  PhoneDisconnect,
  Play,
  Plugs,
  Plus,
  Printer,
  Pulse,
  PushPin,
  PushPinSlash,
  Question,
  Queue,
  Quotes,
  Radio,
  Rewind,
  Robot,
  Rocket,
  RocketLaunch,
  Rows,
  Ruler,
  Scales,
  Scissors,
  SealCheck,
  Share,
  ShareNetwork,
  Shield,
  ShieldCheck,
  ShieldWarning,
  ShoppingCart,
  Shuffle,
  Sidebar,
  SidebarSimple,
  SignOut,
  Siren,
  SkipBack,
  SkipForward,
  SlackLogo,
  Sliders,
  SlidersHorizontal,
  Smiley,
  Sparkle,
  SpeakerHigh,
  SpeakerLow,
  SpeakerSlash,
  Square,
  SquaresFour,
  Stack,
  Stamp,
  Star,
  Stethoscope,
  Stop,
  Sun,
  SunHorizon,
  Table,
  Tag,
  Target,
  Terminal,
  TerminalWindow,
  TextAa,
  TextAlignJustify,
  TextAlignLeft,
  TextT,
  ThumbsDown,
  ThumbsUp,
  Timer,
  ToggleLeft,
  Train,
  Translate,
  Trash,
  Tray,
  TreeStructure,
  TrendDown,
  TrendUp,
  Trophy,
  Truck,
  UploadSimple,
  User,
  UserPlus,
  Users,
  UsersThree,
  VideoCamera,
  Wallet,
  Warning,
  WarningCircle,
  WarningOctagon,
  Waveform,
  WifiHigh,
  WifiLow,
  WifiNone,
  WifiX,
  Wrench,
  X,
  XCircle,
} from "@phosphor-icons/react"

export type { IconWeight }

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
  | "apple-logo"
  | "archive"
  | "arrow-bend-down-right"
  | "arrow-bend-up-left"
  | "arrow-clockwise"
  | "arrow-counter-clockwise"
  | "arrow-down"
  | "arrow-left"
  | "arrows-counter-clockwise"
  | "arrows-down-up"
  | "arrows-in-simple"
  | "arrows-left-right"
  | "arrows-out"
  | "arrows-out-simple"
  | "arrow-square-out"
  | "arrow-up"
  | "arrow-u-up-left"
  | "article"
  | "at"
  | "atom"
  | "battery-charging"
  | "bell-ringing"
  | "bell-slash"
  | "bookmark"
  | "bookmark-simple"
  | "book-open"
  | "books"
  | "brackets-curly"
  | "bug"
  | "buildings"
  | "calendar"
  | "calendar-blank"
  | "calendar-check"
  | "camera"
  | "caret-up-down"
  | "cell-signal-high"
  | "chart-bar"
  | "chart-line"
  | "chart-scatter"
  | "chat-centered-text"
  | "chat-circle"
  | "chats-circle"
  | "checks"
  | "circle"
  | "circle-dashed"
  | "circle-half"
  | "clock"
  | "clock-countdown"
  | "clock-counter-clockwise"
  | "cloud-check"
  | "cloud-fog"
  | "code"
  | "coins"
  | "command"
  | "cookie"
  | "copy-simple"
  | "corners-in"
  | "corners-out"
  | "cpu"
  | "crop"
  | "crosshair"
  | "cube"
  | "currency-dollar"
  | "cursor"
  | "database"
  | "desktop"
  | "device-mobile"
  | "device-tablet"
  | "dice-six"
  | "dots-six-vertical"
  | "dots-three-vertical"
  | "download-simple"
  | "drop"
  | "envelope"
  | "envelope-simple"
  | "eraser"
  | "export"
  | "eye"
  | "eye-slash"
  | "fast-forward"
  | "file"
  | "file-code"
  | "file-csv"
  | "file-image"
  | "file-pdf"
  | "film-slate"
  | "film-strip"
  | "fingerprint"
  | "fire"
  | "flag"
  | "flame"
  | "flask"
  | "flip-horizontal"
  | "flip-vertical"
  | "floppy-disk"
  | "flow-arrow"
  | "folder"
  | "folder-simple"
  | "funnel"
  | "funnel-simple"
  | "gauge"
  | "gear-six"
  | "git-commit"
  | "git-diff"
  | "git-fork"
  | "github-logo"
  | "git-merge"
  | "git-pull-request"
  | "google-logo"
  | "graduation-cap"
  | "graph"
  | "hammer"
  | "hand"
  | "hard-drive"
  | "hard-drives"
  | "hash"
  | "heart"
  | "heartbeat"
  | "hourglass"
  | "house"
  | "image"
  | "images"
  | "image-square"
  | "intersect"
  | "kanban"
  | "key"
  | "keyboard"
  | "layout"
  | "lifebuoy"
  | "link"
  | "link-break"
  | "link-simple"
  | "list-plain"
  | "list-checks"
  | "list-numbers"
  | "lock"
  | "lock-key"
  | "lock-open"
  | "lock-simple"
  | "lock-simple-open"
  | "magnifying-glass-minus"
  | "magnifying-glass-plus"
  | "map-pin"
  | "map-trifold"
  | "megaphone"
  | "microphone"
  | "minus-circle"
  | "music-note"
  | "newspaper"
  | "note-pencil"
  | "notion-logo"
  | "package"
  | "paint-brush"
  | "palette"
  | "paperclip"
  | "paper-plane-tilt"
  | "pause"
  | "pencil-line"
  | "pencil-simple"
  | "pen-nib"
  | "percent"
  | "phone"
  | "phone-disconnect"
  | "play"
  | "plugs"
  | "printer"
  | "push-pin"
  | "push-pin-slash"
  | "question"
  | "queue"
  | "quotes"
  | "radio"
  | "rewind"
  | "robot"
  | "rocket-launch"
  | "rows"
  | "ruler"
  | "scales"
  | "scissors"
  | "seal-check"
  | "share"
  | "share-network"
  | "shield"
  | "shield-check"
  | "shield-warning"
  | "shopping-cart"
  | "shuffle"
  | "siren"
  | "skip-back"
  | "skip-forward"
  | "slack-logo"
  | "sliders"
  | "sliders-horizontal"
  | "smiley"
  | "speaker-high"
  | "speaker-low"
  | "speaker-slash"
  | "square"
  | "stamp"
  | "stethoscope"
  | "stop"
  | "sun-horizon"
  | "table"
  | "tag"
  | "target"
  | "terminal"
  | "terminal-window"
  | "text-aa"
  | "text-align-justify"
  | "text-align-left"
  | "text-t"
  | "thumbs-down"
  | "thumbs-up"
  | "timer"
  | "toggle-left"
  | "train"
  | "translate"
  | "trend-down"
  | "trend-up"
  | "trophy"
  | "truck"
  | "upload-simple"
  | "users"
  | "users-three"
  | "video-camera"
  | "wallet"
  | "warning-circle"
  | "warning-octagon"
  | "waveform"
  | "wifi-high"
  | "wifi-low"
  | "wifi-none"
  | "wifi-x"
  | "wrench"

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
  "apple-logo": AppleLogo,
  "archive": Archive,
  "arrow-bend-down-right": ArrowBendDownRight,
  "arrow-bend-up-left": ArrowBendUpLeft,
  "arrow-clockwise": ArrowClockwise,
  "arrow-counter-clockwise": ArrowCounterClockwise,
  "arrow-down": ArrowDown,
  "arrow-left": ArrowLeft,
  "arrows-counter-clockwise": ArrowsCounterClockwise,
  "arrows-down-up": ArrowsDownUp,
  "arrows-in-simple": ArrowsInSimple,
  "arrows-left-right": ArrowsLeftRight,
  "arrows-out": ArrowsOut,
  "arrows-out-simple": ArrowsOutSimple,
  "arrow-square-out": ArrowSquareOut,
  "arrow-up": ArrowUp,
  "arrow-u-up-left": ArrowUUpLeft,
  "article": Article,
  "at": At,
  "atom": Atom,
  "battery-charging": BatteryCharging,
  "bell-ringing": BellRinging,
  "bell-slash": BellSlash,
  "bookmark": Bookmark,
  "bookmark-simple": BookmarkSimple,
  "book-open": BookOpen,
  "books": Books,
  "brackets-curly": BracketsCurly,
  "bug": Bug,
  "buildings": Buildings,
  "calendar": Calendar,
  "calendar-blank": CalendarBlank,
  "calendar-check": CalendarCheck,
  "camera": Camera,
  "caret-up-down": CaretUpDown,
  "cell-signal-high": CellSignalHigh,
  "chart-bar": ChartBar,
  "chart-line": ChartLine,
  "chart-scatter": ChartScatter,
  "chat-centered-text": ChatCenteredText,
  "chat-circle": ChatCircle,
  "chats-circle": ChatsCircle,
  "checks": Checks,
  "circle": Circle,
  "circle-dashed": CircleDashed,
  "circle-half": CircleHalf,
  "clock": Clock,
  "clock-countdown": ClockCountdown,
  "clock-counter-clockwise": ClockCounterClockwise,
  "cloud-check": CloudCheck,
  "cloud-fog": CloudFog,
  "code": Code,
  "coins": Coins,
  "command": Command,
  "cookie": Cookie,
  "copy-simple": CopySimple,
  "corners-in": CornersIn,
  "corners-out": CornersOut,
  "cpu": Cpu,
  "crop": Crop,
  "crosshair": Crosshair,
  "cube": Cube,
  "currency-dollar": CurrencyDollar,
  "cursor": Cursor,
  "database": Database,
  "desktop": Desktop,
  "device-mobile": DeviceMobile,
  "device-tablet": DeviceTablet,
  "dice-six": DiceSix,
  "dots-six-vertical": DotsSixVertical,
  "dots-three-vertical": DotsThreeVertical,
  "download-simple": DownloadSimple,
  "drop": Drop,
  "envelope": Envelope,
  "envelope-simple": EnvelopeSimple,
  "eraser": Eraser,
  "export": Export,
  "eye": Eye,
  "eye-slash": EyeSlash,
  "fast-forward": FastForward,
  "file": File,
  "file-code": FileCode,
  "file-csv": FileCsv,
  "file-image": FileImage,
  "file-pdf": FilePdf,
  "film-slate": FilmSlate,
  "film-strip": FilmStrip,
  "fingerprint": Fingerprint,
  "fire": Fire,
  "flag": Flag,
  "flame": Flame,
  "flask": Flask,
  "flip-horizontal": FlipHorizontal,
  "flip-vertical": FlipVertical,
  "floppy-disk": FloppyDisk,
  "flow-arrow": FlowArrow,
  "folder": Folder,
  "folder-simple": FolderSimple,
  "funnel": Funnel,
  "funnel-simple": FunnelSimple,
  "gauge": Gauge,
  "gear-six": GearSix,
  "git-commit": GitCommit,
  "git-diff": GitDiff,
  "git-fork": GitFork,
  "github-logo": GithubLogo,
  "git-merge": GitMerge,
  "git-pull-request": GitPullRequest,
  "google-logo": GoogleLogo,
  "graduation-cap": GraduationCap,
  "graph": Graph,
  "hammer": Hammer,
  "hand": Hand,
  "hard-drive": HardDrive,
  "hard-drives": HardDrives,
  "hash": Hash,
  "heart": Heart,
  "heartbeat": Heartbeat,
  "hourglass": Hourglass,
  "house": House,
  "image": Image,
  "images": Images,
  "image-square": ImageSquare,
  "intersect": Intersect,
  "kanban": Kanban,
  "key": Key,
  "keyboard": Keyboard,
  "layout": Layout,
  "lifebuoy": Lifebuoy,
  "link": Link,
  "link-break": LinkBreak,
  "link-simple": LinkSimple,
  "list-plain": List,
  "list-checks": ListChecks,
  "list-numbers": ListNumbers,
  "lock": Lock,
  "lock-key": LockKey,
  "lock-open": LockOpen,
  "lock-simple": LockSimple,
  "lock-simple-open": LockSimpleOpen,
  "magnifying-glass-minus": MagnifyingGlassMinus,
  "magnifying-glass-plus": MagnifyingGlassPlus,
  "map-pin": MapPin,
  "map-trifold": MapTrifold,
  "megaphone": Megaphone,
  "microphone": Microphone,
  "minus-circle": MinusCircle,
  "music-note": MusicNote,
  "newspaper": Newspaper,
  "note-pencil": NotePencil,
  "notion-logo": NotionLogo,
  "package": Package,
  "paint-brush": PaintBrush,
  "palette": Palette,
  "paperclip": Paperclip,
  "paper-plane-tilt": PaperPlaneTilt,
  "pause": Pause,
  "pencil-line": PencilLine,
  "pencil-simple": PencilSimple,
  "pen-nib": PenNib,
  "percent": Percent,
  "phone": Phone,
  "phone-disconnect": PhoneDisconnect,
  "play": Play,
  "plugs": Plugs,
  "printer": Printer,
  "push-pin": PushPin,
  "push-pin-slash": PushPinSlash,
  "question": Question,
  "queue": Queue,
  "quotes": Quotes,
  "radio": Radio,
  "rewind": Rewind,
  "robot": Robot,
  "rocket-launch": RocketLaunch,
  "rows": Rows,
  "ruler": Ruler,
  "scales": Scales,
  "scissors": Scissors,
  "seal-check": SealCheck,
  "share": Share,
  "share-network": ShareNetwork,
  "shield": Shield,
  "shield-check": ShieldCheck,
  "shield-warning": ShieldWarning,
  "shopping-cart": ShoppingCart,
  "shuffle": Shuffle,
  "siren": Siren,
  "skip-back": SkipBack,
  "skip-forward": SkipForward,
  "slack-logo": SlackLogo,
  "sliders": Sliders,
  "sliders-horizontal": SlidersHorizontal,
  "smiley": Smiley,
  "speaker-high": SpeakerHigh,
  "speaker-low": SpeakerLow,
  "speaker-slash": SpeakerSlash,
  "square": Square,
  "stamp": Stamp,
  "stethoscope": Stethoscope,
  "stop": Stop,
  "sun-horizon": SunHorizon,
  "table": Table,
  "tag": Tag,
  "target": Target,
  "terminal": Terminal,
  "terminal-window": TerminalWindow,
  "text-aa": TextAa,
  "text-align-justify": TextAlignJustify,
  "text-align-left": TextAlignLeft,
  "text-t": TextT,
  "thumbs-down": ThumbsDown,
  "thumbs-up": ThumbsUp,
  "timer": Timer,
  "toggle-left": ToggleLeft,
  "train": Train,
  "translate": Translate,
  "trend-down": TrendDown,
  "trend-up": TrendUp,
  "trophy": Trophy,
  "truck": Truck,
  "upload-simple": UploadSimple,
  "users": Users,
  "users-three": UsersThree,
  "video-camera": VideoCamera,
  "wallet": Wallet,
  "warning-circle": WarningCircle,
  "warning-octagon": WarningOctagon,
  "waveform": Waveform,
  "wifi-high": WifiHigh,
  "wifi-low": WifiLow,
  "wifi-none": WifiNone,
  "wifi-x": WifiX,
  "wrench": Wrench,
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
export const AppleLogoIcon = phosphorLightPack.icons["apple-logo"]
export const ArchiveIcon = phosphorLightPack.icons["archive"]
export const ArrowBendDownRightIcon = phosphorLightPack.icons["arrow-bend-down-right"]
export const ArrowBendUpLeftIcon = phosphorLightPack.icons["arrow-bend-up-left"]
export const ArrowClockwiseIcon = phosphorLightPack.icons["arrow-clockwise"]
export const ArrowCounterClockwiseIcon = phosphorLightPack.icons["arrow-counter-clockwise"]
export const ArrowDownIcon = phosphorLightPack.icons["arrow-down"]
export const ArrowLeftIcon = phosphorLightPack.icons["arrow-left"]
export const ArrowsCounterClockwiseIcon = phosphorLightPack.icons["arrows-counter-clockwise"]
export const ArrowsDownUpIcon = phosphorLightPack.icons["arrows-down-up"]
export const ArrowsInSimpleIcon = phosphorLightPack.icons["arrows-in-simple"]
export const ArrowsLeftRightIcon = phosphorLightPack.icons["arrows-left-right"]
export const ArrowsOutIcon = phosphorLightPack.icons["arrows-out"]
export const ArrowsOutSimpleIcon = phosphorLightPack.icons["arrows-out-simple"]
export const ArrowSquareOutIcon = phosphorLightPack.icons["arrow-square-out"]
export const ArrowUpIcon = phosphorLightPack.icons["arrow-up"]
export const ArrowUUpLeftIcon = phosphorLightPack.icons["arrow-u-up-left"]
export const ArticleIcon = phosphorLightPack.icons["article"]
export const AtIcon = phosphorLightPack.icons["at"]
export const AtomIcon = phosphorLightPack.icons["atom"]
export const BatteryChargingIcon = phosphorLightPack.icons["battery-charging"]
export const BellRingingIcon = phosphorLightPack.icons["bell-ringing"]
export const BellSlashIcon = phosphorLightPack.icons["bell-slash"]
export const BookmarkIcon = phosphorLightPack.icons["bookmark"]
export const BookmarkSimpleIcon = phosphorLightPack.icons["bookmark-simple"]
export const BookOpenIcon = phosphorLightPack.icons["book-open"]
export const BooksIcon = phosphorLightPack.icons["books"]
export const BracketsCurlyIcon = phosphorLightPack.icons["brackets-curly"]
export const BugIcon = phosphorLightPack.icons["bug"]
export const BuildingsIcon = phosphorLightPack.icons["buildings"]
export const CalendarIcon = phosphorLightPack.icons["calendar"]
export const CalendarBlankIcon = phosphorLightPack.icons["calendar-blank"]
export const CalendarCheckIcon = phosphorLightPack.icons["calendar-check"]
export const CameraIcon = phosphorLightPack.icons["camera"]
export const CaretUpDownIcon = phosphorLightPack.icons["caret-up-down"]
export const CellSignalHighIcon = phosphorLightPack.icons["cell-signal-high"]
export const ChartBarIcon = phosphorLightPack.icons["chart-bar"]
export const ChartLineIcon = phosphorLightPack.icons["chart-line"]
export const ChartScatterIcon = phosphorLightPack.icons["chart-scatter"]
export const ChatCenteredTextIcon = phosphorLightPack.icons["chat-centered-text"]
export const ChatCircleIcon = phosphorLightPack.icons["chat-circle"]
export const ChatsCircleIcon = phosphorLightPack.icons["chats-circle"]
export const ChecksIcon = phosphorLightPack.icons["checks"]
export const CircleIcon = phosphorLightPack.icons["circle"]
export const CircleDashedIcon = phosphorLightPack.icons["circle-dashed"]
export const CircleHalfIcon = phosphorLightPack.icons["circle-half"]
export const ClockIcon = phosphorLightPack.icons["clock"]
export const ClockCountdownIcon = phosphorLightPack.icons["clock-countdown"]
export const ClockCounterClockwiseIcon = phosphorLightPack.icons["clock-counter-clockwise"]
export const CloudCheckIcon = phosphorLightPack.icons["cloud-check"]
export const CloudFogIcon = phosphorLightPack.icons["cloud-fog"]
export const CodeIcon = phosphorLightPack.icons["code"]
export const CoinsIcon = phosphorLightPack.icons["coins"]
export const CommandIcon = phosphorLightPack.icons["command"]
export const CookieIcon = phosphorLightPack.icons["cookie"]
export const CopySimpleIcon = phosphorLightPack.icons["copy-simple"]
export const CornersInIcon = phosphorLightPack.icons["corners-in"]
export const CornersOutIcon = phosphorLightPack.icons["corners-out"]
export const CpuIcon = phosphorLightPack.icons["cpu"]
export const CropIcon = phosphorLightPack.icons["crop"]
export const CrosshairIcon = phosphorLightPack.icons["crosshair"]
export const CubeIcon = phosphorLightPack.icons["cube"]
export const CurrencyDollarIcon = phosphorLightPack.icons["currency-dollar"]
export const CursorIcon = phosphorLightPack.icons["cursor"]
export const DatabaseIcon = phosphorLightPack.icons["database"]
export const DesktopIcon = phosphorLightPack.icons["desktop"]
export const DeviceMobileIcon = phosphorLightPack.icons["device-mobile"]
export const DeviceTabletIcon = phosphorLightPack.icons["device-tablet"]
export const DiceSixIcon = phosphorLightPack.icons["dice-six"]
export const DotsSixVerticalIcon = phosphorLightPack.icons["dots-six-vertical"]
export const DotsThreeVerticalIcon = phosphorLightPack.icons["dots-three-vertical"]
export const DownloadSimpleIcon = phosphorLightPack.icons["download-simple"]
export const DropIcon = phosphorLightPack.icons["drop"]
export const EnvelopeIcon = phosphorLightPack.icons["envelope"]
export const EnvelopeSimpleIcon = phosphorLightPack.icons["envelope-simple"]
export const EraserIcon = phosphorLightPack.icons["eraser"]
export const ExportIcon = phosphorLightPack.icons["export"]
export const EyeIcon = phosphorLightPack.icons["eye"]
export const EyeSlashIcon = phosphorLightPack.icons["eye-slash"]
export const FastForwardIcon = phosphorLightPack.icons["fast-forward"]
export const FileIcon = phosphorLightPack.icons["file"]
export const FileCodeIcon = phosphorLightPack.icons["file-code"]
export const FileCsvIcon = phosphorLightPack.icons["file-csv"]
export const FileImageIcon = phosphorLightPack.icons["file-image"]
export const FilePdfIcon = phosphorLightPack.icons["file-pdf"]
export const FilmSlateIcon = phosphorLightPack.icons["film-slate"]
export const FilmStripIcon = phosphorLightPack.icons["film-strip"]
export const FingerprintIcon = phosphorLightPack.icons["fingerprint"]
export const FireIcon = phosphorLightPack.icons["fire"]
export const FlagIcon = phosphorLightPack.icons["flag"]
export const FlameIcon = phosphorLightPack.icons["flame"]
export const FlaskIcon = phosphorLightPack.icons["flask"]
export const FlipHorizontalIcon = phosphorLightPack.icons["flip-horizontal"]
export const FlipVerticalIcon = phosphorLightPack.icons["flip-vertical"]
export const FloppyDiskIcon = phosphorLightPack.icons["floppy-disk"]
export const FlowArrowIcon = phosphorLightPack.icons["flow-arrow"]
export const FolderIcon = phosphorLightPack.icons["folder"]
export const FolderSimpleIcon = phosphorLightPack.icons["folder-simple"]
export const FunnelIcon = phosphorLightPack.icons["funnel"]
export const FunnelSimpleIcon = phosphorLightPack.icons["funnel-simple"]
export const GaugeIcon = phosphorLightPack.icons["gauge"]
export const GearSixIcon = phosphorLightPack.icons["gear-six"]
export const GitCommitIcon = phosphorLightPack.icons["git-commit"]
export const GitDiffIcon = phosphorLightPack.icons["git-diff"]
export const GitForkIcon = phosphorLightPack.icons["git-fork"]
export const GithubLogoIcon = phosphorLightPack.icons["github-logo"]
export const GitMergeIcon = phosphorLightPack.icons["git-merge"]
export const GitPullRequestIcon = phosphorLightPack.icons["git-pull-request"]
export const GoogleLogoIcon = phosphorLightPack.icons["google-logo"]
export const GraduationCapIcon = phosphorLightPack.icons["graduation-cap"]
export const GraphIcon = phosphorLightPack.icons["graph"]
export const HammerIcon = phosphorLightPack.icons["hammer"]
export const HandIcon = phosphorLightPack.icons["hand"]
export const HardDriveIcon = phosphorLightPack.icons["hard-drive"]
export const HardDrivesIcon = phosphorLightPack.icons["hard-drives"]
export const HashIcon = phosphorLightPack.icons["hash"]
export const HeartIcon = phosphorLightPack.icons["heart"]
export const HeartbeatIcon = phosphorLightPack.icons["heartbeat"]
export const HourglassIcon = phosphorLightPack.icons["hourglass"]
export const HouseIcon = phosphorLightPack.icons["house"]
export const ImageIcon = phosphorLightPack.icons["image"]
export const ImagesIcon = phosphorLightPack.icons["images"]
export const ImageSquareIcon = phosphorLightPack.icons["image-square"]
export const IntersectIcon = phosphorLightPack.icons["intersect"]
export const KanbanIcon = phosphorLightPack.icons["kanban"]
export const KeyIcon = phosphorLightPack.icons["key"]
export const KeyboardIcon = phosphorLightPack.icons["keyboard"]
export const LayoutIcon = phosphorLightPack.icons["layout"]
export const LifebuoyIcon = phosphorLightPack.icons["lifebuoy"]
export const LinkIcon = phosphorLightPack.icons["link"]
export const LinkBreakIcon = phosphorLightPack.icons["link-break"]
export const LinkSimpleIcon = phosphorLightPack.icons["link-simple"]
export const PlainListIcon = phosphorLightPack.icons["list-plain"]
export const ListChecksIcon = phosphorLightPack.icons["list-checks"]
export const ListNumbersIcon = phosphorLightPack.icons["list-numbers"]
export const LockIcon = phosphorLightPack.icons["lock"]
export const LockKeyIcon = phosphorLightPack.icons["lock-key"]
export const LockOpenIcon = phosphorLightPack.icons["lock-open"]
export const LockSimpleIcon = phosphorLightPack.icons["lock-simple"]
export const LockSimpleOpenIcon = phosphorLightPack.icons["lock-simple-open"]
export const MagnifyingGlassMinusIcon = phosphorLightPack.icons["magnifying-glass-minus"]
export const MagnifyingGlassPlusIcon = phosphorLightPack.icons["magnifying-glass-plus"]
export const MapPinIcon = phosphorLightPack.icons["map-pin"]
export const MapTrifoldIcon = phosphorLightPack.icons["map-trifold"]
export const MegaphoneIcon = phosphorLightPack.icons["megaphone"]
export const MicrophoneIcon = phosphorLightPack.icons["microphone"]
export const MinusCircleIcon = phosphorLightPack.icons["minus-circle"]
export const MusicNoteIcon = phosphorLightPack.icons["music-note"]
export const NewspaperIcon = phosphorLightPack.icons["newspaper"]
export const NotePencilIcon = phosphorLightPack.icons["note-pencil"]
export const NotionLogoIcon = phosphorLightPack.icons["notion-logo"]
export const PackageIcon = phosphorLightPack.icons["package"]
export const PaintBrushIcon = phosphorLightPack.icons["paint-brush"]
export const PaletteIcon = phosphorLightPack.icons["palette"]
export const PaperclipIcon = phosphorLightPack.icons["paperclip"]
export const PaperPlaneTiltIcon = phosphorLightPack.icons["paper-plane-tilt"]
export const PauseIcon = phosphorLightPack.icons["pause"]
export const PencilLineIcon = phosphorLightPack.icons["pencil-line"]
export const PencilSimpleIcon = phosphorLightPack.icons["pencil-simple"]
export const PenNibIcon = phosphorLightPack.icons["pen-nib"]
export const PercentIcon = phosphorLightPack.icons["percent"]
export const PhoneIcon = phosphorLightPack.icons["phone"]
export const PhoneDisconnectIcon = phosphorLightPack.icons["phone-disconnect"]
export const PlayIcon = phosphorLightPack.icons["play"]
export const PlugsIcon = phosphorLightPack.icons["plugs"]
export const PrinterIcon = phosphorLightPack.icons["printer"]
export const PushPinIcon = phosphorLightPack.icons["push-pin"]
export const PushPinSlashIcon = phosphorLightPack.icons["push-pin-slash"]
export const QuestionIcon = phosphorLightPack.icons["question"]
export const QueueIcon = phosphorLightPack.icons["queue"]
export const QuotesIcon = phosphorLightPack.icons["quotes"]
export const RadioIcon = phosphorLightPack.icons["radio"]
export const RewindIcon = phosphorLightPack.icons["rewind"]
export const RobotIcon = phosphorLightPack.icons["robot"]
export const RocketLaunchIcon = phosphorLightPack.icons["rocket-launch"]
export const RowsIcon = phosphorLightPack.icons["rows"]
export const RulerIcon = phosphorLightPack.icons["ruler"]
export const ScalesIcon = phosphorLightPack.icons["scales"]
export const ScissorsIcon = phosphorLightPack.icons["scissors"]
export const SealCheckIcon = phosphorLightPack.icons["seal-check"]
export const ShareIcon = phosphorLightPack.icons["share"]
export const ShareNetworkIcon = phosphorLightPack.icons["share-network"]
export const ShieldIcon = phosphorLightPack.icons["shield"]
export const ShieldCheckIcon = phosphorLightPack.icons["shield-check"]
export const ShieldWarningIcon = phosphorLightPack.icons["shield-warning"]
export const ShoppingCartIcon = phosphorLightPack.icons["shopping-cart"]
export const ShuffleIcon = phosphorLightPack.icons["shuffle"]
export const SirenIcon = phosphorLightPack.icons["siren"]
export const SkipBackIcon = phosphorLightPack.icons["skip-back"]
export const SkipForwardIcon = phosphorLightPack.icons["skip-forward"]
export const SlackLogoIcon = phosphorLightPack.icons["slack-logo"]
export const SlidersIcon = phosphorLightPack.icons["sliders"]
export const SlidersHorizontalIcon = phosphorLightPack.icons["sliders-horizontal"]
export const SmileyIcon = phosphorLightPack.icons["smiley"]
export const SpeakerHighIcon = phosphorLightPack.icons["speaker-high"]
export const SpeakerLowIcon = phosphorLightPack.icons["speaker-low"]
export const SpeakerSlashIcon = phosphorLightPack.icons["speaker-slash"]
export const SquareIcon = phosphorLightPack.icons["square"]
export const StampIcon = phosphorLightPack.icons["stamp"]
export const StethoscopeIcon = phosphorLightPack.icons["stethoscope"]
export const StopIcon = phosphorLightPack.icons["stop"]
export const SunHorizonIcon = phosphorLightPack.icons["sun-horizon"]
export const TableIcon = phosphorLightPack.icons["table"]
export const TagIcon = phosphorLightPack.icons["tag"]
export const TargetIcon = phosphorLightPack.icons["target"]
export const TerminalIcon = phosphorLightPack.icons["terminal"]
export const TerminalWindowIcon = phosphorLightPack.icons["terminal-window"]
export const TextAaIcon = phosphorLightPack.icons["text-aa"]
export const TextAlignJustifyIcon = phosphorLightPack.icons["text-align-justify"]
export const TextAlignLeftIcon = phosphorLightPack.icons["text-align-left"]
export const TextTIcon = phosphorLightPack.icons["text-t"]
export const ThumbsDownIcon = phosphorLightPack.icons["thumbs-down"]
export const ThumbsUpIcon = phosphorLightPack.icons["thumbs-up"]
export const TimerIcon = phosphorLightPack.icons["timer"]
export const ToggleLeftIcon = phosphorLightPack.icons["toggle-left"]
export const TrainIcon = phosphorLightPack.icons["train"]
export const TranslateIcon = phosphorLightPack.icons["translate"]
export const TrendDownIcon = phosphorLightPack.icons["trend-down"]
export const TrendUpIcon = phosphorLightPack.icons["trend-up"]
export const TrophyIcon = phosphorLightPack.icons["trophy"]
export const TruckIcon = phosphorLightPack.icons["truck"]
export const UploadSimpleIcon = phosphorLightPack.icons["upload-simple"]
export const UsersIcon = phosphorLightPack.icons["users"]
export const UsersThreeIcon = phosphorLightPack.icons["users-three"]
export const VideoCameraIcon = phosphorLightPack.icons["video-camera"]
export const WalletIcon = phosphorLightPack.icons["wallet"]
export const WarningCircleIcon = phosphorLightPack.icons["warning-circle"]
export const WarningOctagonIcon = phosphorLightPack.icons["warning-octagon"]
export const WaveformIcon = phosphorLightPack.icons["waveform"]
export const WifiHighIcon = phosphorLightPack.icons["wifi-high"]
export const WifiLowIcon = phosphorLightPack.icons["wifi-low"]
export const WifiNoneIcon = phosphorLightPack.icons["wifi-none"]
export const WifiXIcon = phosphorLightPack.icons["wifi-x"]
export const WrenchIcon = phosphorLightPack.icons["wrench"]
