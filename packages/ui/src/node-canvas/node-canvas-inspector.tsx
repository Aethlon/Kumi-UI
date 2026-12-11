import {
  ArrowRightIcon as ArrowRight,
  LinkBreakIcon as LinkBreak,
  TrashIcon as Trash,
} from "@kumi/icons"

import { AgentMark, AgentStatusPill } from "../agent-ui"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { cn } from "@kumi/utils"

import type {
  NodeCanvasEdge,
  NodeCanvasLabels,
  NodeCanvasNode,
} from "./node-canvas.types"

export function NodeCanvasInspector({
  selectedNode,
  selectedEdge,
  nodes,
  edges,
  readOnly,
  labels,
  onUpdateNode,
  onDeleteNode,
  onDeleteEdge,
  onSelectNode,
}: {
  selectedNode?: NodeCanvasNode
  selectedEdge?: NodeCanvasEdge
  nodes: NodeCanvasNode[]
  edges: NodeCanvasEdge[]
  readOnly: boolean
  labels?: NodeCanvasLabels
  onUpdateNode: (id: string, patch: Partial<NodeCanvasNode>) => void
  onDeleteNode: (id: string) => void
  onDeleteEdge: (id: string) => void
  onSelectNode: (id: string) => void
}) {
  if (selectedEdge) {
    const src = nodes.find((n) => n.id === selectedEdge.source)
    const tgt = nodes.find((n) => n.id === selectedEdge.target)
    return (
      <div className="flex flex-col gap-3 p-3.5">
        <div className="flex items-center justify-between gap-2 border-b border-border/30 pb-2.5">
          <div>
            <p className="text-micro">{labels?.inspector ?? "Inspector"}</p>
            <p className="mt-1 text-sm text-foreground">Connection</p>
          </div>
          {!readOnly ? (
            <Button
              size="xs"
              variant="secondary"
              onClick={() => onDeleteEdge(selectedEdge.id)}
              className="gap-1"
            >
              <LinkBreak size={12} weight="light" aria-hidden />
              {labels?.deleteEdge ?? "Disconnect"}
            </Button>
          ) : null}
        </div>

        <div className="grid gap-2 rounded-lg bg-muted/35 p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-dotmatrix text-muted-foreground">FROM</span>
            <button
              type="button"
              onClick={() => src && onSelectNode(src.id)}
              className="truncate font-dotmatrix text-foreground hover:underline"
            >
              {src?.title ?? selectedEdge.source}
            </button>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-dotmatrix text-muted-foreground">TO</span>
            <button
              type="button"
              onClick={() => tgt && onSelectNode(tgt.id)}
              className="truncate font-dotmatrix text-foreground hover:underline"
            >
              {tgt?.title ?? selectedEdge.target}
            </button>
          </div>
          {selectedEdge.label ? (
            <div className="flex items-center justify-between gap-2 border-t border-border/25 pt-2">
              <span className="font-dotmatrix text-muted-foreground">CONDITION</span>
              <span className="font-dotmatrix text-foreground">{selectedEdge.label}</span>
            </div>
          ) : null}
        </div>
      </div>
    )
  }

  if (!selectedNode) {
    return (
      <div className="flex h-full flex-col justify-between gap-4 p-3.5 text-xs">
        <div className="grid gap-2">
          <p className="text-micro">{labels?.inspector ?? "Inspector"}</p>
          <p className="leading-relaxed text-muted-foreground">
            {labels?.emptySelection ??
              "Select any node or wire to inspect parameters, payloads, and downstream connections."}
          </p>
        </div>

        <div className="grid gap-1.5 rounded-lg bg-muted/35 p-3 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <div className="flex justify-between">
            <span>NODES</span>
            <span className="text-foreground tabular-nums">{nodes.length}</span>
          </div>
          <div className="flex justify-between">
            <span>EDGES</span>
            <span className="text-foreground tabular-nums">{edges.length}</span>
          </div>
          <p className="mt-1 border-t border-border/25 pt-2 font-sans text-[0.7rem] leading-snug text-muted-foreground/85">
            Drag nodes to reposition. Click any right port dot then left port dot to connect.
          </p>
        </div>
      </div>
    )
  }

  const incoming = edges.filter((e) => e.target === selectedNode.id)
  const outgoing = edges.filter((e) => e.source === selectedNode.id)
  const configEntries = Object.entries(selectedNode.config ?? {})

  return (
    <div className="flex flex-col gap-3.5 p-3.5">
      <div className="flex items-start justify-between gap-2 border-b border-border/30 pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <AgentMark
            name={selectedNode.title}
            active={selectedNode.status === "running"}
            size="sm"
          />
          <div className="min-w-0">
            <p className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
              {selectedNode.kind} · {selectedNode.id}
            </p>
            <p className="truncate text-sm text-foreground">{selectedNode.title}</p>
          </div>
        </div>
        <AgentStatusPill
          status={selectedNode.status === "error" ? "failed" : (selectedNode.status ?? "idle")}
          label={selectedNode.status ?? "idle"}
        />
      </div>

      {!readOnly ? (
        <div className="grid gap-2">
          <label className="grid gap-1">
            <span className="text-micro">Label</span>
            <Input
              value={selectedNode.title}
              aria-label="Node label"
              onChange={(e) => onUpdateNode(selectedNode.id, { title: e.target.value })}
              className="h-8 text-xs"
            />
          </label>
          <label className="grid gap-1">
            <span className="text-micro">Role / subtitle</span>
            <Input
              value={selectedNode.subtitle ?? ""}
              aria-label="Node subtitle"
              onChange={(e) => onUpdateNode(selectedNode.id, { subtitle: e.target.value })}
              className="h-8 text-xs"
            />
          </label>
        </div>
      ) : null}

      <div className="grid grid-cols-2 divide-x divide-border/30 rounded-lg border border-border/30 bg-muted/25">
        <div className="px-2.5 py-2">
          <p className="text-micro">Latency</p>
          <p className="mt-0.5 font-dotmatrix text-xs text-foreground tabular-nums">
            {selectedNode.durationMs !== undefined ? `${selectedNode.durationMs}ms` : "—"}
          </p>
        </div>
        <div className="px-2.5 py-2">
          <p className="text-micro">Tokens</p>
          <p className="mt-0.5 font-dotmatrix text-xs text-foreground tabular-nums">
            {selectedNode.tokens !== undefined ? selectedNode.tokens.toLocaleString() : "—"}
          </p>
        </div>
      </div>

      {configEntries.length > 0 ? (
        <div className="grid gap-1.5">
          <p className="text-micro">Parameters</p>
          <dl className="grid gap-1 rounded-lg bg-muted/35 p-2.5 text-xs">
            {configEntries.map(([key, value]) => (
              <div key={key} className="flex items-baseline justify-between gap-2">
                <dt className="font-dotmatrix text-[0.65rem] text-muted-foreground">{key}</dt>
                <dd className="truncate font-dotmatrix text-[0.68rem] text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      {selectedNode.outputPreview ? (
        <div className="grid gap-1.5">
          <p className="text-micro">Last output</p>
          <pre className="max-h-28 overflow-auto rounded-lg bg-muted/40 p-2.5 font-dotmatrix text-[0.65rem] leading-relaxed text-foreground">
            {selectedNode.outputPreview}
          </pre>
        </div>
      ) : null}

      <div className="grid gap-1.5">
        <p className="text-micro">Links ({incoming.length} in / {outgoing.length} out)</p>
        {outgoing.length > 0 || incoming.length > 0 ? (
          <ul className="grid gap-1 text-xs">
            {outgoing.map((edge) => {
              const target = nodes.find((n) => n.id === edge.target)
              return (
                <li
                  key={edge.id}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-md bg-muted/35 px-2.5 py-1.5",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => target && onSelectNode(target.id)}
                    className="inline-flex min-w-0 items-center gap-1.5 text-foreground hover:underline"
                  >
                    <ArrowRight size={11} weight="light" aria-hidden />
                    <span className="truncate">{target?.title ?? edge.target}</span>
                  </button>
                  {!readOnly ? (
                    <button
                      type="button"
                      aria-label={`Remove connection to ${target?.title ?? edge.target}`}
                      onClick={() => onDeleteEdge(edge.id)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <LinkBreak size={12} weight="light" />
                    </button>
                  ) : null}
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="text-xs text-muted-foreground">Unconnected node</p>
        )}
      </div>

      {!readOnly ? (
        <div className="border-t border-border/30 pt-2.5">
          <Button
            size="xs"
            variant="ghost"
            onClick={() => onDeleteNode(selectedNode.id)}
            className="w-full justify-center gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <Trash size={12} weight="light" aria-hidden />
            {labels?.deleteNode ?? "Delete node"}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
