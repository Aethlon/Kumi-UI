import { createElement } from "react"
import {
  type Icon as PhosphorIconComponent,
  type IconProps as PhosphorIconProps,
  CaretDown,
  CaretLeft,
  CaretRight,
  CaretUp,
  Check,
  CheckCircle,
  CircleNotch,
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

/* Phosphor wrappers mirroring the lucide API so callers need not
   change markup; weight "light" matches the former strokeWidth 1.2.
   Defaults: size is forwarded as given (callers use 16px / size-4),
   weight "light", color "currentColor". No JSX here so this stays .ts. */

export type IconProps = Omit<PhosphorIconProps, "ref"> & {
  // Compat with the former Hugeicons API: accepted but mapped to weight.
  strokeWidth?: string | number
}

export function makeIcon(Source: PhosphorIconComponent) {
  return function Icon({
    strokeWidth: _strokeWidth,
    weight,
    color = "currentColor",
    size,
    ...props
  }: IconProps) {
    return createElement(Source, {
      size,
      weight: weight ?? "light",
      color,
      ...props,
    })
  }
}

/* Compat shim: lets callers that rendered a Phosphor icon component via
   the former HugeiconsIcon {icon, size, strokeWidth} API keep compiling. */
export function HugeiconsIcon({
  icon: Source,
  strokeWidth: _strokeWidth,
  weight,
  color = "currentColor",
  size,
  ...props
}: { icon: PhosphorIconComponent } & IconProps) {
  return createElement(Source, {
    size,
    weight: weight ?? "light",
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
