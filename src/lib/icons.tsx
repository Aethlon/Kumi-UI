import {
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
  type Icon as PhosphorIconComponent,
  type IconProps as PhosphorIconProps,
} from "@phosphor-icons/react"

/* Phosphor wrappers mirroring the lucide API so callers need not
   change markup; weight "light" matches the former strokeWidth 1.2. */

type IconProps = Omit<PhosphorIconProps, "ref"> & {
  // Compat with the former Hugeicons API: accepted but mapped to weight.
  strokeWidth?: string | number
}

function makeIcon(Source: PhosphorIconComponent) {
  return function Icon({
    strokeWidth: _strokeWidth,
    weight,
    color = "currentColor",
    size,
    ...props
  }: IconProps) {
    return (
      <Source size={size} weight={weight ?? "light"} color={color} {...props} />
    )
  }
}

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

/* Compat shim: lets callers that rendered a Phosphor icon component via
   the former HugeiconsIcon {icon, size, strokeWidth} API keep compiling. */
function HugeiconsIcon({
  icon: Source,
  strokeWidth: _strokeWidth,
  weight,
  color = "currentColor",
  size,
  ...props
}: { icon: PhosphorIconComponent } & IconProps) {
  return (
    <Source size={size} weight={weight ?? "light"} color={color} {...props} />
  )
}

export { HugeiconsIcon }
export type { IconProps as SystemIconProps }
