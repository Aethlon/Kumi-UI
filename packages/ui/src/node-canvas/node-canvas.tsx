import * as React from "react"
import { useReducedMotion } from "motion/react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  ArrowsOutSimpleIcon as ArrowsOutSimple,
  CpuIcon as Cpu,
  FlowArrowIcon as FlowArrow,
  GitBranchIcon as GitBranch,
  HandIcon as Hand,
  ZapIcon as Lightning,
  MinusIcon as Minus,
  PaperPlaneTiltIcon as PaperPlaneTilt,
  PlayIcon as Play,
  PlusIcon as Plus,
  TerminalWindowIcon as TerminalWindow,
} from "@kumi/icons"

import { AgentMark, AgentStatusPill } from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import {
  NODE_WIDTH,
  bezierEdgePath,
  computeFitViewport,
  nodeHeight,
  portWorldPosition,
  resolvePorts,
  topologicalExecutionWaves,
} from "./node-canvas-math"
import { NodeCanvasInspector } from "./node-canvas-inspector"
import type {
  NodeCanvasEdge,
  NodeCanvasNode,
  NodeCanvasNodeKind,
  NodeCanvasProps,
} from "./node-canvas.types"
import { nodeCanvasCardVariants, nodeCanvasVariants } from "./node-canvas.variants"

const EMPTY_NODES: NodeCanvasNode[] = []
const EMPTY_EDGES: NodeCanvasEdge[] = []

/* Edge connectors draw in once, slowly, on mount (instant under reduced motion). */
const EDGE_DRAW_MS = 1500

/* Keeps a surface mounted through its exit tween, then unmounts it.
   Re-toggling mid-animation flips the classes back and restarts cleanly. */
function useStagedPresence(open: boolean, exitMs: number) {
  const [mounted, setMounted] = React.useState(open)
  const [exiting, setExiting] = React.useState(false)

  React.useEffect(() => {
    if (open) {
      setMounted(true)
      setExiting(false)
      return
    }
    if (!mounted) return
    setExiting(true)
    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timer = window.setTimeout(() => {
      setMounted(false)
      setExiting(false)
    }, reduced ? 0 : exitMs)
    return () => window.clearTimeout(timer)
  }, [open, mounted, exitMs])

  return { mounted, exiting }
}

const KIND_META: Record<
  NodeCanvasNodeKind,
  { label: string; badge: string; iconCls: string }
> = {
  trigger: { label: "Trigger", badge: "TRG", iconCls: "bg-rx-amber/15 text-rx-amber" },
  llm: { label: "Model", badge: "LLM", iconCls: "bg-rx-violet/15 text-rx-violet" },
  tool: { label: "Tool", badge: "SYS", iconCls: "bg-rx-cyan/15 text-rx-cyan" },
  condition: { label: "Branch", badge: "IF", iconCls: "bg-rx-emerald/15 text-rx-emerald" },
  human: { label: "Approval", badge: "HITL", iconCls: "bg-rx-orange/15 text-rx-orange" },
  output: { label: "Output", badge: "OUT", iconCls: "bg-rx-sky/15 text-rx-sky" },
}

function NodeKindIcon({ kind }: { kind: NodeCanvasNodeKind }) {
  if (kind === "trigger") return <Lightning size={13} weight="light" aria-hidden />
  if (kind === "llm") return <Cpu size={13} weight="light" aria-hidden />
  if (kind === "tool") return <TerminalWindow size={13} weight="light" aria-hidden />
  if (kind === "condition") return <GitBranch size={13} weight="light" aria-hidden />
  if (kind === "human") return <Hand size={13} weight="light" aria-hidden />
  return <PaperPlaneTilt size={13} weight="light" aria-hidden />
}

function NodeCanvas({
  nodes: controlledNodes,
  defaultNodes = EMPTY_NODES,
  edges: controlledEdges,
  defaultEdges = EMPTY_EDGES,
  selectedNodeId: controlledSelectedId,
  onNodesChange,
  onEdgesChange,
  onSelectNode,
  onExecute,
  readOnly = false,
  showControls = true,
  showMinimap = true,
  /* Opt-in: embeds (hero stage, landing showcase) stay canvas-only unless
     the inspector is explicitly requested. */
  showInspector = false,
  snapToGrid = true,
  height = 540,
  title = "Workflow canvas",
  subtitle,
  renderNodeBody,
  labels,
  className,
}: NodeCanvasProps) {
  const uid = React.useId().replace(/:/g, "")
  const reduceMotion = useReducedMotion()

  const [internalNodes, setInternalNodes] = React.useState<NodeCanvasNode[]>(defaultNodes)
  const [internalEdges, setInternalEdges] = React.useState<NodeCanvasEdge[]>(defaultEdges)
  const [internalSelectedId, setInternalSelectedId] = React.useState<string | null>(
    defaultNodes[0]?.id ?? null,
  )
  const [selectedEdgeId, setSelectedEdgeId] = React.useState<string | null>(null)

  const nodes = controlledNodes ?? internalNodes
  const edges = controlledEdges ?? internalEdges
  const selectedId =
    controlledSelectedId !== undefined ? controlledSelectedId : internalSelectedId

  const [viewport, setViewport] = React.useState({ x: 32, y: 40, zoom: 0.92 })
  const inspectorOpen = showInspector
  const [addMenuOpen, setAddMenuOpen] = React.useState(false)
  const [executing, setExecuting] = React.useState(false)
  const [liveStatuses, setLiveStatuses] = React.useState<
    Record<string, NodeCanvasNode["status"]>
  >({})
  const [activeEdgeIds, setActiveEdgeIds] = React.useState<Record<string, boolean>>({})
  const [pendingSource, setPendingSource] = React.useState<{
    nodeId: string
    portId: string
  } | null>(null)
  const [cursorWorld, setCursorWorld] = React.useState<{ x: number; y: number } | null>(
    null,
  )

  const addMenuPresence = useStagedPresence(addMenuOpen, 140)
  const bannerPresence = useStagedPresence(Boolean(pendingSource), 140)
  const inspectorPresence = useStagedPresence(inspectorOpen, 200)

  const [edgesDrawn, setEdgesDrawn] = React.useState(reduceMotion === true)
  const [edgesSettled, setEdgesSettled] = React.useState(reduceMotion === true)

  React.useEffect(() => {
    if (reduceMotion) {
      setEdgesDrawn(true)
      setEdgesSettled(true)
      return
    }
    const frame = window.requestAnimationFrame(() => setEdgesDrawn(true))
    const timer = window.setTimeout(() => setEdgesSettled(true), EDGE_DRAW_MS)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [reduceMotion])

  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const timersRef = React.useRef<number[]>([])
  const dragRef = React.useRef<
    | {
        mode: "pan"
        startX: number
        startY: number
        originX: number
        originY: number
      }
    | {
        mode: "node"
        nodeId: string
        startX: number
        startY: number
        originX: number
        originY: number
      }
    | null
  >(null)

  const clearTimers = React.useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  React.useEffect(() => () => clearTimers(), [clearTimers])

  const commitNodes = React.useCallback(
    (updater: (prev: NodeCanvasNode[]) => NodeCanvasNode[]) => {
      if (controlledNodes === undefined) {
        setInternalNodes((prev) => {
          const next = updater(prev)
          onNodesChange?.(next)
          return next
        })
      } else {
        onNodesChange?.(updater(controlledNodes))
      }
    },
    [controlledNodes, onNodesChange],
  )

  const commitEdges = React.useCallback(
    (updater: (prev: NodeCanvasEdge[]) => NodeCanvasEdge[]) => {
      if (controlledEdges === undefined) {
        setInternalEdges((prev) => {
          const next = updater(prev)
          onEdgesChange?.(next)
          return next
        })
      } else {
        onEdgesChange?.(updater(controlledEdges))
      }
    },
    [controlledEdges, onEdgesChange],
  )

  function selectNode(id: string | null) {
    if (controlledSelectedId === undefined) setInternalSelectedId(id)
    setSelectedEdgeId(null)
    onSelectNode?.(id)
  }

  function fitToView() {
    const rect = stageRef.current?.getBoundingClientRect()
    const w = rect?.width && rect.width > 0 ? rect.width : 760
    const h = rect?.height && rect.height > 0 ? rect.height : height
    setViewport(computeFitViewport(nodes, w, h))
  }

  function handleReset() {
    clearTimers()
    setExecuting(false)
    setLiveStatuses({})
    setActiveEdgeIds({})
    setPendingSource(null)
    if (controlledNodes === undefined) setInternalNodes(defaultNodes)
    if (controlledEdges === undefined) setInternalEdges(defaultEdges)
    selectNode(defaultNodes[0]?.id ?? null)
    const rect = stageRef.current?.getBoundingClientRect()
    if (rect && rect.width > 0) {
      setViewport(computeFitViewport(defaultNodes, rect.width, rect.height))
    } else {
      setViewport({ x: 32, y: 40, zoom: 0.92 })
    }
  }

  function runWorkflow() {
    if (executing || nodes.length === 0) return
    clearTimers()
    onExecute?.(nodes, edges)

    const waves = topologicalExecutionWaves(nodes, edges)
    if (reduceMotion) {
      const doneMap: Record<string, NodeCanvasNode["status"]> = {}
      nodes.forEach((n) => {
        doneMap[n.id] = "done"
      })
      setLiveStatuses(doneMap)
      return
    }

    setExecuting(true)
    setLiveStatuses({})
    setActiveEdgeIds({})

    waves.forEach((waveIds, idx) => {
      const tStart = window.setTimeout(() => {
        setLiveStatuses((prev) => {
          const next = { ...prev }
          waveIds.forEach((id) => {
            next[id] = "running"
          })
          return next
        })
        const edgeLights: Record<string, boolean> = {}
        edges.forEach((e) => {
          if (waveIds.includes(e.target) || waveIds.includes(e.source)) {
            edgeLights[e.id] = true
          }
        })
        setActiveEdgeIds(edgeLights)
      }, idx * 520)

      const tDone = window.setTimeout(() => {
        setLiveStatuses((prev) => {
          const next = { ...prev }
          waveIds.forEach((id) => {
            next[id] = "done"
          })
          return next
        })
        if (idx === waves.length - 1) {
          setExecuting(false)
          setActiveEdgeIds({})
        }
      }, idx * 520 + 420)

      timersRef.current.push(tStart, tDone)
    })
  }

  function addNode(kind: NodeCanvasNodeKind) {
    if (readOnly) return
    const meta = KIND_META[kind]
    const anchor = nodes[nodes.length - 1]
    const nextX = anchor ? anchor.x + 276 : 48
    const nextY = anchor ? anchor.y + ((nodes.length % 2 === 0 ? -1 : 1) * 32) : 84
    const id = `n-${Date.now().toString(36).slice(-4)}`
    const created: NodeCanvasNode = {
      id,
      kind,
      title: `New ${meta.label}`,
      subtitle: kind === "llm" ? "gpt-5.4 · stream" : "Ready",
      x: Math.round(nextX / 16) * 16,
      y: Math.max(24, Math.round(nextY / 16) * 16),
      status: "idle",
      config: { mode: kind, timeout: "30s" },
    }
    commitNodes((prev) => [...prev, created])
    if (anchor && anchor.kind !== "output" && kind !== "trigger") {
      const sourcePort = resolvePorts(anchor, "output")[0]?.id ?? "out"
      commitEdges((prev) => [
        ...prev,
        {
          id: `e-${anchor.id}-${id}`,
          source: anchor.id,
          target: id,
          sourcePort,
          targetPort: "in",
        },
      ])
    }
    selectNode(id)
    setAddMenuOpen(false)
  }

  function deleteNode(nodeId: string) {
    if (readOnly) return
    commitNodes((prev) => prev.filter((n) => n.id !== nodeId))
    commitEdges((prev) =>
      prev.filter((e) => e.source !== nodeId && e.target !== nodeId),
    )
    if (selectedId === nodeId) selectNode(null)
  }

  function deleteEdge(edgeId: string) {
    if (readOnly) return
    commitEdges((prev) => prev.filter((e) => e.id !== edgeId))
    if (selectedEdgeId === edgeId) setSelectedEdgeId(null)
  }

  function completeConnection(targetNodeId: string, targetPortId: string) {
    if (readOnly || !pendingSource) return
    if (pendingSource.nodeId === targetNodeId) {
      setPendingSource(null)
      return
    }
    const exists = edges.some(
      (e) =>
        e.source === pendingSource.nodeId &&
        e.target === targetNodeId &&
        (e.sourcePort ?? "out") === pendingSource.portId &&
        (e.targetPort ?? "in") === targetPortId,
    )
    if (!exists) {
      commitEdges((prev) => [
        ...prev,
        {
          id: `e-${pendingSource.nodeId}-${targetNodeId}-${Date.now().toString(36).slice(-3)}`,
          source: pendingSource.nodeId,
          target: targetNodeId,
          sourcePort: pendingSource.portId,
          targetPort: targetPortId,
          label: pendingSource.portId === "false" || pendingSource.portId === "true"
            ? pendingSource.portId
            : undefined,
        },
      ])
    }
    setPendingSource(null)
    setCursorWorld(null)
  }

  function toWorldPoint(clientX: number, clientY: number) {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return { x: 0, y: 0 }
    return {
      x: (clientX - rect.left - viewport.x) / viewport.zoom,
      y: (clientY - rect.top - viewport.y) / viewport.zoom,
    }
  }

  function onStagePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return
    const target = e.target as HTMLElement
    if (target.closest("[data-canvas-node]") || target.closest("[data-canvas-hud]")) {
      return
    }
    setPendingSource(null)
    setAddMenuOpen(false)
    setSelectedEdgeId(null)
    dragRef.current = {
      mode: "pan",
      startX: e.clientX,
      startY: e.clientY,
      originX: viewport.x,
      originY: viewport.y,
    }
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  function onStagePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (pendingSource) {
      setCursorWorld(toWorldPoint(e.clientX, e.clientY))
    }
    const drag = dragRef.current
    if (!drag) return
    if (drag.mode === "pan") {
      setViewport((v) => ({
        ...v,
        x: drag.originX + (e.clientX - drag.startX),
        y: drag.originY + (e.clientY - drag.startY),
      }))
      return
    }
    if (drag.mode === "node" && !readOnly) {
      const dx = (e.clientX - drag.startX) / viewport.zoom
      const dy = (e.clientY - drag.startY) / viewport.zoom
      const rawX = drag.originX + dx
      const rawY = drag.originY + dy
      const nx = snapToGrid ? Math.round(rawX / 16) * 16 : Math.round(rawX)
      const ny = snapToGrid ? Math.round(rawY / 16) * 16 : Math.round(rawY)
      commitNodes((prev) =>
        prev.map((n) => (n.id === drag.nodeId ? { ...n, x: nx, y: ny } : n)),
      )
    }
  }

  function onStagePointerUp() {
    dragRef.current = null
  }

  function nudgeSelected(dx: number, dy: number) {
    if (readOnly || !selectedId) return
    commitNodes((prev) =>
      prev.map((n) =>
        n.id === selectedId ? { ...n, x: n.x + dx, y: n.y + dy } : n,
      ),
    )
  }

  function onAddMenuKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      setAddMenuOpen(false)
      return
    }
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'),
    )
    if (items.length === 0) return
    const index = items.indexOf(document.activeElement as HTMLElement)
    if (event.key === "ArrowDown") {
      event.preventDefault()
      items[(index + 1) % items.length]?.focus()
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      items[(index - 1 + items.length) % items.length]?.focus()
    } else if (event.key === "Home") {
      event.preventDefault()
      items[0]?.focus()
    } else if (event.key === "End") {
      event.preventDefault()
      items[items.length - 1]?.focus()
    }
  }

  const resolvedNodes = React.useMemo(
    () =>
      nodes.map((n) => ({
        ...n,
        status: liveStatuses[n.id] ?? n.status ?? "idle",
      })),
    [nodes, liveStatuses],
  )

  const nodeMap = React.useMemo(
    () => new Map(resolvedNodes.map((n) => [n.id, n])),
    [resolvedNodes],
  )
  const selectedNode = resolvedNodes.find((n) => n.id === selectedId)
  const selectedEdge = edges.find((e) => e.id === selectedEdgeId)

  const pendingEdgePreview = React.useMemo(() => {
    if (!pendingSource || !cursorWorld) return null
    const srcNode = nodeMap.get(pendingSource.nodeId)
    if (!srcNode) return null
    const p1 = portWorldPosition(srcNode, "output", pendingSource.portId)
    return bezierEdgePath(p1.x, p1.y, cursorWorld.x, cursorWorld.y)
  }, [pendingSource, cursorWorld, nodeMap])

  // Minimap bounding box
  const miniBounds = React.useMemo(() => {
    if (resolvedNodes.length === 0) return { minX: 0, minY: 0, width: 800, height: 500 }
    let minX = Infinity
    let minY = Infinity
    let maxX = -Infinity
    let maxY = -Infinity
    resolvedNodes.forEach((n) => {
      minX = Math.min(minX, n.x)
      minY = Math.min(minY, n.y)
      maxX = Math.max(maxX, n.x + NODE_WIDTH)
      maxY = Math.max(maxY, n.y + nodeHeight(n))
    })
    const pad = 60
    return {
      minX: minX - pad,
      minY: minY - pad,
      width: Math.max(240, maxX - minX + pad * 2),
      height: Math.max(180, maxY - minY + pad * 2),
    }
  }, [resolvedNodes])

  const dotStep = Math.max(10, Math.round(24 * viewport.zoom))

  return (
    <section
      data-slot="node-canvas"
      aria-label={title}
      onKeyDown={(e) => {
        const tag = (e.target as HTMLElement).tagName
        if (tag === "INPUT" || tag === "TEXTAREA") return
        if (e.key === "Escape") {
          setPendingSource(null)
          setAddMenuOpen(false)
          setSelectedEdgeId(null)
        } else if ((e.key === "Delete" || e.key === "Backspace") && !readOnly) {
          if (selectedEdgeId) deleteEdge(selectedEdgeId)
          else if (selectedId) deleteNode(selectedId)
        } else if (selectedId && !readOnly) {
          const step = e.shiftKey ? 32 : 16
          if (e.key === "ArrowRight") {
            e.preventDefault()
            nudgeSelected(step, 0)
          } else if (e.key === "ArrowLeft") {
            e.preventDefault()
            nudgeSelected(-step, 0)
          } else if (e.key === "ArrowDown") {
            e.preventDefault()
            nudgeSelected(0, step)
          } else if (e.key === "ArrowUp") {
            e.preventDefault()
            nudgeSelected(0, -step)
          }
        }
      }}
      className={cn(nodeCanvasVariants(), className)}
    >
      {/* Top toolbar */}
      <header className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border/30 bg-card px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-foreground shadow-[var(--shadow-surface)]">
            <FlowArrow size={15} weight="light" aria-hidden />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-sm font-normal text-foreground">{title}</h3>
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                {nodes.length} NODES · {edges.length} EDGES
              </span>
            </div>
            {subtitle ? (
              <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {showControls && !readOnly ? (
            <div className="relative">
              <Button
                size="xs"
                variant="secondary"
                aria-expanded={addMenuOpen}
                aria-haspopup="menu"
                onClick={() => setAddMenuOpen((o) => !o)}
                className="gap-1 max-sm:min-h-11"
              >
                <Plus size={12} weight="light" aria-hidden />
                {labels?.addNode ?? "Add node"}
              </Button>
              {addMenuPresence.mounted ? (
                <div
                  role="menu"
                  aria-label="Add node kind"
                  data-open={addMenuOpen ? "" : undefined}
                  data-closed={addMenuOpen ? undefined : ""}
                  inert={!addMenuOpen}
                  onKeyDown={onAddMenuKeyDown}
                  className={cn(
                    "absolute right-0 z-30 mt-1.5 flex w-44 flex-col gap-0.5 rounded-xl bg-popover p-1.5 shadow-[var(--shadow-modal)]",
                    addMenuOpen ? "s02-menu-in" : "s02-menu-out",
                  )}
                >
                  {(
                    ["trigger", "llm", "tool", "condition", "human", "output"] as const
                  ).map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      role="menuitem"
                      onClick={() => addNode(kind)}
                      className="flex min-h-8 items-center justify-between rounded-lg px-2.5 text-left text-xs text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50 active:bg-accent max-sm:min-h-11 motion-reduce:transition-none"
                    >
                      <span className="inline-flex items-center gap-2">
                        <NodeKindIcon kind={kind} />
                        {KIND_META[kind].label}
                      </span>
                      <span className="font-dotmatrix text-[0.6rem] text-muted-foreground">
                        {KIND_META[kind].badge}
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          <Button
            size="xs"
            onClick={runWorkflow}
            disabled={executing || nodes.length === 0}
            className="gap-1.5 max-sm:min-h-11"
          >
            <Play size={11} weight="fill" aria-hidden />
            {executing ? (labels?.running ?? "Executing…") : (labels?.execute ?? "Execute")}
          </Button>

        </div>
      </header>

      {/* Main split: interactive canvas + docked inspector */}
      <div
        className={cn(
          "grid min-h-0 flex-1",
          inspectorPresence.mounted ? "lg:grid-cols-[minmax(0,1fr)_272px]" : "grid-cols-1",
        )}
      >
        {/* Interactive pan/zoom dot-grid viewport */}
        <div
          ref={stageRef}
          onPointerDown={onStagePointerDown}
          onPointerMove={onStagePointerMove}
          onPointerUp={onStagePointerUp}
          onPointerCancel={onStagePointerUp}
          onWheel={(e) => {
            if (!e.ctrlKey && !e.metaKey) return
            e.preventDefault()
            const delta = e.deltaY < 0 ? 0.08 : -0.08
            setViewport((v) => ({
              ...v,
              zoom: Math.max(0.45, Math.min(1.65, Number((v.zoom + delta).toFixed(2)))),
            }))
          }}
          role="region"
          aria-label="Node graph viewport"
          style={{
            height,
            backgroundColor: "var(--background)",
            backgroundImage:
              "radial-gradient(color-mix(in srgb, var(--foreground) 16%, transparent) 1px, transparent 1px)",
            backgroundSize: `${dotStep}px ${dotStep}px`,
            backgroundPosition: `${viewport.x}px ${viewport.y}px`,
            touchAction: "none",
          }}
          className="relative cursor-grab overflow-hidden overscroll-contain active:cursor-grabbing"
        >
          {/* Scaled world layer */}
          <div
            style={{
              transform: `translate3d(${viewport.x}px, ${viewport.y}px, 0) scale(${viewport.zoom})`,
              transformOrigin: "0 0",
            }}
            className="pointer-events-none absolute inset-0"
          >
            {/* Edges SVG layer */}
            <svg
              className="pointer-events-auto overflow-visible"
              width="1"
              height="1"
              aria-hidden
            >
              <defs>
                <marker
                  id={`${uid}-arrow`}
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0,0 L8,4 L0,8 z" fill="var(--foreground)" fillOpacity="0.55" />
                </marker>
              </defs>

              {edges.map((edge) => {
                const src = nodeMap.get(edge.source)
                const tgt = nodeMap.get(edge.target)
                if (!src || !tgt) return null
                const p1 = portWorldPosition(src, "output", edge.sourcePort)
                const p2 = portWorldPosition(tgt, "input", edge.targetPort)
                const { d, midX, midY } = bezierEdgePath(p1.x, p1.y, p2.x, p2.y)
                const isSelected = selectedEdgeId === edge.id
                const isLit = activeEdgeIds[edge.id]

                return (
                  <g
                    key={edge.id}
                    style={{ cursor: "pointer" }}
                    onClick={(ev) => {
                      ev.stopPropagation()
                      selectNode(null)
                      setSelectedEdgeId(edge.id)
                    }}
                  >
                    {/* Hit target */}
                    <path d={d} fill="none" stroke="transparent" strokeWidth="14" />
                    <path
                      d={d}
                      fill="none"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={edgesDrawn ? 0 : 1}
                      markerEnd={edgesSettled ? `url(#${uid}-arrow)` : undefined}
                      style={{
                        stroke: isLit || isSelected ? "var(--rx-sky)" : "var(--foreground)",
                        strokeOpacity: isSelected || isLit ? 0.92 : 0.28,
                        strokeWidth: isSelected || isLit ? 2.2 : 1.5,
                        transition: reduceMotion
                          ? "none"
                          : `stroke-dashoffset ${EDGE_DRAW_MS}ms var(--ease-smooth), stroke 150ms var(--ease-snappy), stroke-opacity 150ms var(--ease-snappy), stroke-width 150ms var(--ease-snappy)`,
                      }}
                      className="motion-reduce:transition-none"
                    />
                    {isLit && !reduceMotion ? (
                      <circle r="3.5" fill="var(--rx-sky)">
                        <animateMotion dur="1.5s" repeatCount="indefinite" path={d} />
                      </circle>
                    ) : null}
                    {edge.label ? (
                      <g transform={`translate(${midX}, ${midY})`}>
                        <rect
                          x="-24"
                          y="-9"
                          width="48"
                          height="18"
                          rx="4"
                          fill="var(--card)"
                          stroke="var(--border)"
                          strokeOpacity="0.5"
                        />
                        <text
                          textAnchor="middle"
                          y="3"
                          fontSize="9.5"
                          style={{
                            fill: "var(--muted-foreground)",
                            fontFamily: "var(--font-dotmatrix)",
                          }}
                        >
                          {edge.label.toUpperCase()}
                        </text>
                      </g>
                    ) : null}
                  </g>
                )
              })}

              {pendingEdgePreview ? (
                <path
                  d={pendingEdgePreview.d}
                  fill="none"
                  stroke="var(--foreground)"
                  strokeOpacity="0.7"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              ) : null}
            </svg>

            {/* Draggable nodes */}
            <div className="s02-list-in contents">
              {resolvedNodes.map((node) => {
              const inputs = resolvePorts(node, "input")
              const outputs = resolvePorts(node, "output")
              const isSelected = selectedId === node.id
              const h = nodeHeight(node)
              const meta = KIND_META[node.kind]

              return (
                <div
                  key={node.id}
                  data-canvas-node={node.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${node.title} (${meta.label})`}
                  style={{ left: node.x, top: node.y, minHeight: h }}
                  onClick={(e) => {
                    e.stopPropagation()
                    selectNode(node.id)
                  }}
                  onPointerDown={(e) => {
                    const el = e.target as HTMLElement
                    if (el.closest("[data-port]")) return
                    e.stopPropagation()
                    selectNode(node.id)
                    if (readOnly) return
                    dragRef.current = {
                      mode: "node",
                      nodeId: node.id,
                      startX: e.clientX,
                      startY: e.clientY,
                      originX: node.x,
                      originY: node.y,
                    }
                    e.currentTarget.setPointerCapture?.(e.pointerId)
                  }}
                  className={cn(
                    "pointer-events-auto cursor-grab active:cursor-grabbing",
                    nodeCanvasCardVariants({
                      status: node.status ?? "idle",
                      selected: isSelected,
                    }),
                  )}                >
                  {/* Node header */}
                  <div className="flex items-center justify-between gap-2 border-b border-border/25 px-3 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className={cn("grid size-6 shrink-0 place-items-center rounded", meta.iconCls)}>
                        <NodeKindIcon kind={node.kind} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs text-foreground">{node.title}</p>
                        {node.subtitle ? (
                          <p className="truncate font-dotmatrix text-[0.6rem] text-muted-foreground">
                            {node.subtitle}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <AgentMark
                      name={node.title}
                      active={node.status === "running"}
                      size="sm"
                    />
                  </div>

                  {/* Node body / telemetry */}
                  {renderNodeBody ? (
                    <div className="px-3 py-2">{renderNodeBody(node)}</div>
                  ) : (
                    <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                      <AgentStatusPill
                        status={node.status === "error" ? "failed" : (node.status ?? "idle")}
                        label={node.status ?? meta.badge}
                        className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                      />
                      <span className="font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
                        {node.durationMs !== undefined ? `${node.durationMs}ms` : meta.badge}
                      </span>
                    </div>
                  )}

                  {/* Input port handles (left edge) */}
                  {inputs.map((port, idx) => {
                    const top =
                      ((idx + 1) / (inputs.length + 1)) * Math.max(24, h - 50) + 44
                    const canDrop = Boolean(pendingSource && pendingSource.nodeId !== node.id)
                    return (
                      <button
                        key={port.id}
                        type="button"
                        data-port="input"
                        aria-label={`Connect to ${node.title} ${port.label}`}
                        title={port.label}
                        onClick={(e) => {
                          e.stopPropagation()
                          completeConnection(node.id, port.id)
                        }}
                        style={{ top: top - 6 }}
                        className={cn(
                          "absolute -left-1.5 size-3 rounded-full border border-foreground/75 bg-background transition-[transform,background-color] duration-150 ease-[var(--ease-snappy)] outline-none before:absolute before:-inset-4 before:rounded-full before:content-[''] focus-visible:before:ring-2 focus-visible:before:ring-ring active:scale-90 motion-reduce:transition-none",
                          canDrop
                            ? "scale-125 bg-foreground"
                            : "hover:scale-125",
                        )}
                      />
                    )
                  })}

                  {/* Output port handles (right edge) */}
                  {outputs.map((port, idx) => {
                    const top =
                      ((idx + 1) / (outputs.length + 1)) * Math.max(24, h - 50) + 44
                    const isOrigin =
                      pendingSource?.nodeId === node.id && pendingSource.portId === port.id
                    return (
                      <button
                        key={port.id}
                        type="button"
                        data-port="output"
                        aria-label={`Connect from ${node.title} ${port.label}`}
                        title={`Wire from ${port.label}`}
                        onClick={(e) => {
                          e.stopPropagation()
                          if (readOnly) return
                          setPendingSource(
                            isOrigin ? null : { nodeId: node.id, portId: port.id },
                          )
                        }}
                        style={{ top: top - 6 }}
                        className={cn(
                          "absolute -right-1.5 size-3 rounded-full border border-foreground bg-card transition-[transform,background-color] duration-150 ease-[var(--ease-snappy)] outline-none before:absolute before:-inset-4 before:rounded-full before:content-[''] focus-visible:before:ring-2 focus-visible:before:ring-ring active:scale-90 motion-reduce:transition-none",
                          isOrigin
                            ? "scale-125 bg-foreground"
                            : "hover:scale-125 hover:bg-foreground",
                        )}
                      />
                    )
                  })}
                </div>
              )
            })}
            </div>
          </div>

          {/* Pending connection banner */}
          {bannerPresence.mounted ? (
            <div
              data-canvas-hud
              className="pointer-events-none absolute top-3 left-1/2 z-20 -translate-x-1/2"
            >
              <div
                data-open={pendingSource ? "" : undefined}
                data-closed={pendingSource ? undefined : ""}
                className={cn(
                  "rounded-full bg-card px-3 py-1 font-dotmatrix text-[0.65rem] text-foreground shadow-[var(--shadow-modal)]",
                  pendingSource ? "s02-menu-in" : "s02-menu-out",
                )}
              >
                SELECT ANY LEFT INPUT PORT TO CONNECT · ESC TO CANCEL
              </div>
            </div>
          ) : null}

          {/* Bottom-left zoom & fit HUD */}
          {showControls ? (
            <div
              data-canvas-hud
              className="s02-menu-in absolute bottom-3 left-3 z-20 flex max-w-[calc(100%-1.5rem)] flex-wrap items-center gap-0.5 rounded-lg bg-card p-1 shadow-[var(--shadow-modal)] [animation-duration:var(--duration-menu)] motion-reduce:animate-none"
            >
              <Button
                size="icon-xs"
                variant="ghost"
                aria-label="Zoom out"
                className="max-sm:size-11"
                onClick={() =>
                  setViewport((v) => ({
                    ...v,
                    zoom: Math.max(0.45, Number((v.zoom - 0.1).toFixed(2))),
                  }))
                }
              >
                <Minus size={12} weight="light" />
              </Button>
              <span
                key={Math.round(viewport.zoom * 100)}
                className="s02-pop-in min-w-11 text-center font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums [animation-duration:var(--duration-micro)] motion-reduce:animate-none"
              >
                {Math.round(viewport.zoom * 100)}%
              </span>
              <Button
                size="icon-xs"
                variant="ghost"
                aria-label="Zoom in"
                className="max-sm:size-11"
                onClick={() =>
                  setViewport((v) => ({
                    ...v,
                    zoom: Math.min(1.65, Number((v.zoom + 0.1).toFixed(2))),
                  }))
                }
              >
                <Plus size={12} weight="light" />
              </Button>
              <span aria-hidden className="mx-0.5 h-3.5 w-px bg-border/40" />
              <Button
                size="icon-xs"
                variant="ghost"
                aria-label={labels?.fitView ?? "Fit workflow"}
                className="max-sm:size-11"
                onClick={fitToView}
              >
                <ArrowsOutSimple size={12} weight="light" />
              </Button>
              <Button
                size="icon-xs"
                variant="ghost"
                aria-label={labels?.reset ?? "Reset canvas"}
                className="max-sm:size-11"
                onClick={handleReset}
              >
                <ArrowCounterClockwise size={12} weight="light" />
              </Button>
            </div>
          ) : null}

          {/* Bottom-right radar minimap */}
          {showMinimap && resolvedNodes.length > 0 ? (
            <div
              data-canvas-hud
              aria-hidden
              className="s02-menu-in absolute right-3 bottom-3 z-20 hidden w-36 overflow-hidden rounded-lg bg-card p-1.5 shadow-[var(--shadow-modal)] [animation-delay:80ms] [animation-duration:var(--duration-menu)] sm:block motion-reduce:animate-none"
            >
              <svg
                viewBox={`${miniBounds.minX} ${miniBounds.minY} ${miniBounds.width} ${miniBounds.height}`}
                className="h-20 w-full"
              >
                {edges.map((e) => {
                  const s = nodeMap.get(e.source)
                  const t = nodeMap.get(e.target)
                  if (!s || !t) return null
                  return (
                    <line
                      key={e.id}
                      x1={s.x + NODE_WIDTH}
                      y1={s.y + 36}
                      x2={t.x}
                      y2={t.y + 36}
                      stroke="var(--foreground)"
                      strokeOpacity="0.28"
                      strokeWidth="6"
                    />
                  )
                })}
                {resolvedNodes.map((n) => (
                  <rect
                    key={n.id}
                    x={n.x}
                    y={n.y}
                    width={NODE_WIDTH}
                    height={nodeHeight(n)}
                    rx="16"
                    fill={
                      n.id === selectedId || n.status === "running"
                        ? "var(--foreground)"
                        : "var(--muted-foreground)"
                    }
                    fillOpacity={n.id === selectedId ? 0.9 : 0.45}
                  />
                ))}
              </svg>
            </div>
          ) : null}
        </div>

        {/* Docked node & connection inspector */}
        {inspectorPresence.mounted ? (
          <aside
            aria-label="Node inspector"
            data-open={inspectorOpen ? "" : undefined}
            data-closed={inspectorOpen ? undefined : ""}
            inert={!inspectorOpen}
            className={cn(
              "border-t border-border/30 bg-card lg:border-t-0 lg:border-l",
              inspectorOpen
                ? "s02-pop-in [animation-duration:var(--duration-menu)] motion-reduce:animate-none"
                : "s02-pop-out motion-reduce:animate-none",
            )}
          >
            <NodeCanvasInspector
              selectedNode={selectedNode}
              selectedEdge={selectedEdge}
              nodes={resolvedNodes}
              edges={edges}
              readOnly={readOnly}
              labels={labels}
              onUpdateNode={(id, patch) =>
                commitNodes((prev) =>
                  prev.map((n) => (n.id === id ? { ...n, ...patch } : n)),
                )
              }
              onDeleteNode={deleteNode}
              onDeleteEdge={deleteEdge}
              onSelectNode={(id) => selectNode(id)}
            />
          </aside>
        ) : null}
      </div>
    </section>
  )
}

export { NodeCanvas }
