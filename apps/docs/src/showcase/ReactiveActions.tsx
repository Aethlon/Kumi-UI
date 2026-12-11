import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"

import {
  CheckIcon,
  type IconComponent as PhosphorIcon,
  ArrowClockwiseIcon as ArrowClockwise,
  BatteryChargingIcon as BatteryCharging,
  BookmarkIcon as Bookmark,
  BugIcon as Bug,
  CalendarIcon as Calendar,
  CameraIcon as Camera,
  ClockIcon as Clock,
  CloudCheckIcon as CloudCheck,
  CodeIcon as Code,
  CopyIcon as Copy,
  CpuIcon as Cpu,
  CreditCardIcon as CreditCard,
  DatabaseIcon as Database,
  DownloadSimpleIcon as DownloadSimple,
  EnvelopeIcon as Envelope,
  EyeIcon as Eye,
  FileIcon as File,
  FireIcon as Fire,
  FloppyDiskIcon as FloppyDisk,
  FolderIcon as Folder,
  GlobeIcon as Globe,
  HardDriveIcon as HardDrive,
  HardDrivesIcon as HardDrives,
  HeartIcon as Heart,
  HeartbeatIcon as Heartbeat,
  KeyIcon as Key,
  ZapIcon as Lightning,
  LockIcon as Lock,
  MapPinIcon as MapPin,
  MicrophoneIcon as Microphone,
  PackageIcon as Package,
  PauseIcon as Pause,
  PencilLineIcon as PencilLine,
  PencilSimpleIcon as PencilSimple,
  PlayIcon as Play,
  PrinterIcon as Printer,
  ActivityIcon as Pulse,
  RocketLaunchIcon as RocketLaunch,
  ShieldIcon as Shield,
  ShoppingCartIcon as ShoppingCart,
  CellSignalHighIcon as CellSignalHigh,
  LayersIcon as Stack,
  StarIcon as Star,
  StopIcon as Stop,
  TargetIcon as Target,
  TerminalWindowIcon as TerminalWindow,
  TimerIcon as Timer,
  TrashIcon as Trash,
  TruckIcon as Truck,
  UploadSimpleIcon as UploadSimple,
  VideoCameraIcon as VideoCamera,
  WalletIcon as Wallet,
  WifiHighIcon as WifiHigh,
} from "@kumi/icons"

/*
 * ReactiveActions — 56 SaaS-grade icon tiles, one specific hue each.
 * Choreography: press (0.92) → pending breath → done burst with a check
 * badge + tinted tile → soft reset on an eased tween. No words, no
 * springs. Colors live on the icons at all times.
 */

const TEAL = "var(--rx-teal)"
const SKY = "var(--rx-sky)"
const EMERALD = "var(--rx-emerald)"
const LIME = "var(--rx-lime)"
const AMBER = "var(--rx-amber)"
const ORANGE = "var(--rx-orange)"
const ROSE = "var(--rx-rose)"
const CYAN = "var(--rx-cyan)"

type Action = {
  label: string
  done: string
  Icon: PhosphorIcon
  color: string
  latency?: number
}

const ACTIONS: Action[] = [
  { label: "Start run", done: "Running", Icon: Play, color: TEAL, latency: 900 },
  { label: "Arm agent", done: "Armed", Icon: Target, color: CYAN, latency: 800 },
  { label: "Go live", done: "Live", Icon: CellSignalHigh, color: EMERALD, latency: 700 },
  { label: "Track", done: "Tracking", Icon: Pulse, color: TEAL, latency: 600 },
  { label: "Copy link", done: "Copied", Icon: Copy, color: SKY },
  { label: "Deploy", done: "Deployed", Icon: RocketLaunch, color: ORANGE },
  { label: "Send", done: "Sent", Icon: Envelope, color: CYAN },
  { label: "Download", done: "Saved", Icon: DownloadSimple, color: SKY },
  { label: "Upload", done: "Uploaded", Icon: UploadSimple, color: SKY },
  { label: "Save", done: "Saved", Icon: FloppyDisk, color: LIME },
  { label: "Delete", done: "Deleted", Icon: Trash, color: ROSE },
  { label: "Refresh", done: "Refreshed", Icon: ArrowClockwise, color: SKY },
  { label: "Rebuild", done: "Rebuilt", Icon: Package, color: ORANGE },
  { label: "Restart", done: "Restarted", Icon: ArrowClockwise, color: SKY },
  { label: "Pause", done: "Paused", Icon: Pause, color: AMBER },
  { label: "Stop", done: "Stopped", Icon: Stop, color: ROSE },
  { label: "Sync", done: "Synced", Icon: ArrowClockwise, color: TEAL },
  { label: "Enable", done: "Enabled", Icon: Heartbeat, color: EMERALD },
  { label: "Mute", done: "Muted", Icon: Microphone, color: AMBER },
  { label: "Lock", done: "Locked", Icon: Lock, color: SKY },
  { label: "Unlock", done: "Unlocked", Icon: Key, color: CYAN },
  { label: "Bookmark", done: "Bookmarked", Icon: Bookmark, color: ROSE },
  { label: "Star", done: "Starred", Icon: Star, color: AMBER },
  { label: "Heart", done: "Loved", Icon: Heart, color: ROSE },
  { label: "Watch", done: "Watching", Icon: Eye, color: EMERALD },
  { label: "Edit", done: "Edited", Icon: PencilSimple, color: SKY },
  { label: "Rename", done: "Renamed", Icon: PencilLine, color: CYAN },
  { label: "New folder", done: "Created", Icon: Folder, color: AMBER },
  { label: "New file", done: "Created", Icon: File, color: SKY },
  { label: "Capture", done: "Captured", Icon: Camera, color: LIME },
  { label: "Record", done: "Recording", Icon: VideoCamera, color: ROSE },
  { label: "Protect", done: "Protected", Icon: Shield, color: TEAL },
  { label: "Charge", done: "Charged", Icon: CreditCard, color: LIME },
  { label: "Top up", done: "Topped up", Icon: Wallet, color: EMERALD },
  { label: "Boost", done: "Boosted", Icon: Lightning, color: AMBER },
  { label: "Set timer", done: "Set", Icon: Timer, color: AMBER },
  { label: "Schedule", done: "Scheduled", Icon: Calendar, color: ORANGE },
  { label: "Clock in", done: "Clocked in", Icon: Clock, color: EMERALD },
  { label: "Pin", done: "Pinned", Icon: MapPin, color: ROSE },
  { label: "Publish", done: "Published", Icon: Globe, color: CYAN },
  { label: "Print", done: "Printed", Icon: Printer, color: EMERALD },
  { label: "Recharge", done: "Charged", Icon: BatteryCharging, color: TEAL },
  { label: "Connect", done: "Connected", Icon: WifiHigh, color: TEAL },
  { label: "Commit", done: "Committed", Icon: Database, color: LIME },
  { label: "Layer", done: "Layered", Icon: Stack, color: SKY },
  { label: "Ship", done: "Shipped", Icon: Truck, color: ORANGE },
  { label: "Add to cart", done: "Added", Icon: ShoppingCart, color: ORANGE },
  { label: "Run command", done: "Ran", Icon: TerminalWindow, color: CYAN },
  { label: "Format", done: "Formatted", Icon: Code, color: LIME },
  { label: "Debug", done: "Debugged", Icon: Bug, color: ROSE },
  { label: "Ignite", done: "Ignited", Icon: Fire, color: ORANGE },
  { label: "Compile", done: "Compiled", Icon: Cpu, color: LIME },
  { label: "Index", done: "Indexed", Icon: HardDrives, color: CYAN },
  { label: "Back up", done: "Backed up", Icon: CloudCheck, color: SKY },
  { label: "Purge", done: "Purged", Icon: HardDrive, color: ROSE },
  { label: "Replay", done: "Replayed", Icon: ArrowClockwise, color: TEAL },
]

const RESET_MS = 1500

function ReactiveTile({
  action,
  index,
}: {
  action: Action
  index: number
}) {
  const [state, setState] = useState<"idle" | "pending" | "done">("idle")
  const resetTimer = useRef<number | null>(null)
  const done = state === "done"

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current)
    }
  }, [])

  function run() {
    if (state !== "idle") return
    setState("pending")
    resetTimer.current = window.setTimeout(() => {
      setState("done")
      resetTimer.current = window.setTimeout(() => setState("idle"), RESET_MS)
    }, action.latency ?? 700)
  }

  return (
    <motion.button
      type="button"
      onClick={run}
      title={done ? action.done : action.label}
      aria-label={done ? action.done : action.label}
      initial={{ opacity: 0, y: 10, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
        delay: (index % 12) * 0.025,
      }}
      whileTap={{ scale: 0.92 }}
      className="group relative flex size-16 items-center justify-center rounded-xl bg-muted/40 outline-hidden transition-[background-color,box-shadow] duration-300 ease-[var(--ease-smooth)] hover:bg-muted hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-graphite)_60%,transparent)] focus-visible:ring-2 focus-visible:ring-ring/50"
      style={
        done
          ? {
              backgroundColor: `color-mix(in oklab, ${action.color} 14%, transparent)`,
              boxShadow: `0 0 0 1px color-mix(in oklab, ${action.color} 35%, transparent)`,
            }
          : undefined
      }
    >
      <motion.span
        className="relative flex items-center justify-center"
        animate={
          state === "pending"
            ? { scale: [1, 1.16, 1], opacity: [0.85, 1, 1] }
            : state === "done"
              ? { scale: [0.7, 1.22, 1], opacity: 1 }
              : { scale: 1, opacity: 0.85 }
        }
        transition={
          state === "pending"
            ? { duration: 0.55, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.45, ease: "easeOut" }
        }
      >
        <action.Icon size={24} weight="light" color={action.color} />
      </motion.span>

      <AnimatePresence>
        {done ? (
          <motion.span
            key="burst"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.34, 1.4, 0.64, 1] }}
            className="absolute top-1.5 right-1.5 flex size-4 items-center justify-center rounded-full"
            style={{ backgroundColor: action.color }}
          >
            <CheckIcon
              className="size-2.5"
              style={{ color: "var(--brand-foreground)" }}
            />
          </motion.span>
        ) : null}
      </AnimatePresence>
    </motion.button>
  )
}

function ReactiveActions() {
  const hues = new Set(ACTIONS.map((a) => a.color)).size
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {String(ACTIONS.length).padStart(2, "0")} ACTIONS
        </p>
        <p className="font-dotmatrix text-xs text-brand">
          {String(hues).padStart(2, "0")} HUES
        </p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          00 SPRINGS
        </p>
      </div>
      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6 lg:grid-cols-8">
        {ACTIONS.map((action, index) => (
          <ReactiveTile key={action.label} action={action} index={index} />
        ))}
      </div>
      <p className="font-normal text-sm text-muted-foreground">
        Press → breathe → burst → reset. Each tile carries its own hue on
        the icon at all times, so the color tells the story before the
        animation does.
      </p>
    </div>
  )
}

export { ReactiveActions }
