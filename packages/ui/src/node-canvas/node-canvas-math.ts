import type { NodeCanvasEdge, NodeCanvasNode, NodeCanvasPort } from "./node-canvas.types"

export const NODE_WIDTH = 228
export const NODE_HEADER_HEIGHT = 38
export const NODE_BASE_HEIGHT = 96

export function resolvePorts(node: NodeCanvasNode, kind: "input" | "output"): NodeCanvasPort[] {
  if (kind === "input") {
    if (node.inputs) return node.inputs
    return node.kind === "trigger" ? [] : [{ id: "in", label: "In", kind: "input" }]
  }
  if (node.outputs) return node.outputs
  if (node.kind === "output") return []
  if (node.kind === "condition") {
    return [
      { id: "true", label: "True", kind: "output" },
      { id: "false", label: "False", kind: "output" },
    ]
  }
  return [{ id: "out", label: "Out", kind: "output" }]
}

export function nodeHeight(node: NodeCanvasNode): number {
  const ins = resolvePorts(node, "input").length
  const outs = resolvePorts(node, "output").length
  const maxPorts = Math.max(1, ins, outs)
  return Math.max(NODE_BASE_HEIGHT, NODE_HEADER_HEIGHT + 34 + maxPorts * 20)
}

export function portWorldPosition(
  node: NodeCanvasNode,
  side: "input" | "output",
  portId?: string,
): { x: number; y: number } {
  const list = resolvePorts(node, side)
  const idx = portId ? Math.max(0, list.findIndex((p) => p.id === portId)) : 0
  const count = Math.max(1, list.length)
  const h = nodeHeight(node)
  const areaTop = NODE_HEADER_HEIGHT + 12
  const areaH = Math.max(24, h - areaTop - 12)
  const step = areaH / (count + 1)
  return {
    x: side === "input" ? node.x : node.x + NODE_WIDTH,
    y: node.y + areaTop + step * (idx + 1),
  }
}

export function bezierEdgePath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): { d: string; midX: number; midY: number } {
  const dx = Math.max(54, Math.abs(x2 - x1) * 0.48)
  const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`
  return { d, midX: (x1 + x2) / 2, midY: (y1 + y2) / 2 }
}

export function computeFitViewport(
  nodes: NodeCanvasNode[],
  viewportW: number,
  viewportH: number,
): { x: number; y: number; zoom: number } {
  if (nodes.length === 0 || viewportW <= 0 || viewportH <= 0) {
    return { x: 24, y: 24, zoom: 1 }
  }
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity

  for (const node of nodes) {
    minX = Math.min(minX, node.x)
    minY = Math.min(minY, node.y)
    maxX = Math.max(maxX, node.x + NODE_WIDTH)
    maxY = Math.max(maxY, node.y + nodeHeight(node))
  }

  const pad = 48
  const graphW = Math.max(120, maxX - minX)
  const graphH = Math.max(120, maxY - minY)
  const scaleX = (viewportW - pad * 2) / graphW
  const scaleY = (viewportH - pad * 2) / graphH
  const zoom = Math.max(0.45, Math.min(1.1, Math.min(scaleX, scaleY)))
  const x = (viewportW - graphW * zoom) / 2 - minX * zoom
  const y = (viewportH - graphH * zoom) / 2 - minY * zoom
  return { x, y, zoom }
}

export function topologicalExecutionWaves(
  nodes: NodeCanvasNode[],
  edges: NodeCanvasEdge[],
): string[][] {
  if (nodes.length === 0) return []
  const byId = new Set(nodes.map((n) => n.id))
  const inDegree = new Map<string, number>()
  const adj = new Map<string, string[]>()

  for (const n of nodes) {
    inDegree.set(n.id, 0)
    adj.set(n.id, [])
  }
  for (const e of edges) {
    if (!byId.has(e.source) || !byId.has(e.target) || e.source === e.target) continue
    adj.get(e.source)?.push(e.target)
    inDegree.set(e.target, (inDegree.get(e.target) ?? 0) + 1)
  }

  const waves: string[][] = []
  let frontier = nodes
    .filter((n) => (inDegree.get(n.id) ?? 0) === 0)
    .map((n) => n.id)
  const visited = new Set<string>()

  while (frontier.length > 0) {
    waves.push(frontier)
    const nextFrontier: string[] = []
    for (const id of frontier) {
      visited.add(id)
      for (const nextId of adj.get(id) ?? []) {
        const rem = (inDegree.get(nextId) ?? 1) - 1
        inDegree.set(nextId, rem)
        if (rem <= 0 && !visited.has(nextId) && !nextFrontier.includes(nextId)) {
          nextFrontier.push(nextId)
        }
      }
    }
    frontier = nextFrontier
  }

  const remaining = nodes.filter((n) => !visited.has(n.id)).map((n) => n.id)
  if (remaining.length > 0) waves.push(remaining)
  return waves
}
