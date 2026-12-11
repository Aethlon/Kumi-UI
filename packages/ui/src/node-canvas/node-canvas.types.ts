import type * as React from "react"

export type NodeCanvasNodeKind =
  | "trigger"
  | "llm"
  | "tool"
  | "condition"
  | "human"
  | "output"

export type NodeCanvasNodeStatus =
  | "idle"
  | "running"
  | "done"
  | "error"
  | "waiting"

export interface NodeCanvasPort {
  id: string
  label: string
  kind: "input" | "output"
}

export interface NodeCanvasNode {
  id: string
  kind: NodeCanvasNodeKind
  title: string
  subtitle?: string
  x: number
  y: number
  status?: NodeCanvasNodeStatus
  durationMs?: number
  tokens?: number
  inputs?: NodeCanvasPort[]
  outputs?: NodeCanvasPort[]
  config?: Record<string, string>
  outputPreview?: string
}

export interface NodeCanvasEdge {
  id: string
  source: string
  target: string
  sourcePort?: string
  targetPort?: string
  label?: string
}

export interface NodeCanvasLabels {
  execute?: string
  running?: string
  addNode?: string
  fitView?: string
  reset?: string
  inspector?: string
  emptySelection?: string
  deleteNode?: string
  deleteEdge?: string
}

export interface NodeCanvasProps {
  /** Controlled workflow nodes. */
  nodes?: NodeCanvasNode[]
  /** Uncontrolled initial nodes. */
  defaultNodes?: NodeCanvasNode[]
  /** Controlled workflow edges. */
  edges?: NodeCanvasEdge[]
  /** Uncontrolled initial edges. */
  defaultEdges?: NodeCanvasEdge[]
  /** Controlled selected node id. */
  selectedNodeId?: string | null
  /** Fired whenever node coordinates, properties, or membership change. */
  onNodesChange?: (nodes: NodeCanvasNode[]) => void
  /** Fired whenever edges are connected or removed. */
  onEdgesChange?: (edges: NodeCanvasEdge[]) => void
  /** Fired when active selection changes. */
  onSelectNode?: (nodeId: string | null) => void
  /** Fired when user triggers pipeline execution. */
  onExecute?: (nodes: NodeCanvasNode[], edges: NodeCanvasEdge[]) => void
  /** Lock dragging, wiring, and edits for view-only embeds. */
  readOnly?: boolean
  /** Show zoom, fit, and add-node controls. */
  showControls?: boolean
  /** Show bottom-right viewport radar minimap. */
  showMinimap?: boolean
  /** Show docked node & edge inspector panel. Opt-in — defaults to false
   *  so embeds render the canvas and toolbar only. */
  showInspector?: boolean
  /** Snap dragged nodes onto a 16px grid. */
  snapToGrid?: boolean
  /** Canvas viewport height in pixels. */
  height?: number
  /** Workflow header title. */
  title?: string
  /** Workflow header subtitle. */
  subtitle?: string
  /** Optional custom node card body renderer. */
  renderNodeBody?: (node: NodeCanvasNode) => React.ReactNode
  /** UI copy overrides for localization or custom terminology. */
  labels?: NodeCanvasLabels
  className?: string
}
