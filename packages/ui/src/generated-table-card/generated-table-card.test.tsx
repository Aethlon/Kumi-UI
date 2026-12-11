import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GeneratedTableCard } from "./generated-table-card"
import type { GeneratedTableDataset } from "./generated-table-card.types"
import Example from "./examples/generated-table-card"

const COLUMNS = [
  { key: "relay", label: "Relay" },
  { key: "runs", label: "Runs", align: "right" as const },
  { key: "cost", label: "Cost", align: "right" as const },
]

const ROWS = [
  { relay: "relay-07", runs: 128, cost: "$12.40" },
  { relay: "relay-12", runs: 94, cost: "$9.10" },
  { relay: "relay-03", runs: 61, cost: "$5.85" },
]

const EXPECTED_TSV =
  "Relay\tRuns\tCost\nrelay-07\t128\t$12.40\nrelay-12\t94\t$9.10\nrelay-03\t61\t$5.85"

const DATASETS: GeneratedTableDataset[] = [
  {
    id: "relay-usage",
    title: "Q3 relay usage",
    sourceNote: "Generated from the billing export",
    columns: COLUMNS,
    rows: ROWS,
  },
  {
    id: "ticket-topics",
    title: "Support tickets by topic",
    sourceNote: "Generated from the help desk",
    columns: [
      { key: "topic", label: "Topic" },
      { key: "tickets", label: "Tickets", align: "right" },
    ],
    rows: [
      { topic: "Billing", tickets: 142 },
      { topic: "Access", tickets: 97 },
    ],
  },
  {
    id: "deploy-frequency",
    title: "Deploy frequency",
    sourceNote: "Generated from CI events",
    columns: [
      { key: "service", label: "Service" },
      { key: "deploys", label: "Deploys", align: "right" },
    ],
    rows: [{ service: "api-gateway", deploys: 86 }],
  },
]

function stubClipboard() {
  const writeText = vi.fn(async () => undefined)
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  })
  return writeText
}

describe("GeneratedTableCard", () => {
  it("renders header, rows, sr-only caption and dotmatrix row count", () => {
    const { container } = render(
      <GeneratedTableCard
        title="Q3 relay usage"
        sourceNote="Generated from the billing export"
        columns={COLUMNS}
        rows={ROWS}
      />,
    )

    expect(screen.getByText("AI generated")).toBeTruthy()
    expect(screen.getByText("Q3 relay usage")).toBeTruthy()
    expect(screen.getByText("Generated from the billing export")).toBeTruthy()

    expect(screen.getByText("relay-07")).toBeTruthy()
    expect(screen.getByText("128")).toBeTruthy()
    expect(screen.getByText("$5.85")).toBeTruthy()

    const caption = container.querySelector('[data-slot="table-caption"]')
    expect(caption?.textContent).toBe("Q3 relay usage — 3 rows")
    expect(caption?.className).toContain("sr-only")

    const count = container.querySelector(
      '[data-slot="generated-table-card-row-count"]',
    )
    expect(count?.textContent).toBe("3 rows")
    expect(count?.className).toContain("font-dotmatrix")

    const head = screen.getByText("Runs")
    expect(head.getAttribute("scope")).toBe("col")
    expect(head.getAttribute("data-align")).toBe("right")
  })

  it("keeps horizontal scrolling inside its own container", () => {
    const { container } = render(
      <GeneratedTableCard columns={COLUMNS} rows={ROWS} />,
    )

    const scroll = container.querySelector(
      '[data-slot="generated-table-card-scroll"]',
    )
    expect(scroll?.className).toContain("overflow-x-auto")
    expect(scroll?.className).toContain("min-w-0")
    expect(scroll?.className).toContain("max-w-full")
    expect(
      container.querySelector('[data-slot="generated-table-card"]')?.className,
    ).toContain("min-w-0")
  })

  it("copies TSV built from the visible data and flips to Copied", async () => {
    const writeText = stubClipboard()
    const onCopyTsv = vi.fn()

    render(
      <GeneratedTableCard
        title="Q3 relay usage"
        columns={COLUMNS}
        rows={ROWS}
        onCopyTsv={onCopyTsv}
      />,
    )

    fireEvent.click(screen.getByRole("button", { name: "Copy TSV" }))

    await waitFor(() => expect(writeText).toHaveBeenCalledWith(EXPECTED_TSV))
    expect(onCopyTsv).toHaveBeenCalledWith(EXPECTED_TSV)
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
  })

  it("collapses TSV-breaking whitespace so each row stays on one line", async () => {
    const writeText = stubClipboard()

    render(
      <GeneratedTableCard
        title="Notes"
        columns={[
          { key: "name", label: "Name" },
          { key: "note", label: "Note" },
        ]}
        rows={[
          { name: "alpha", note: "one\ttwo" },
          { name: "beta", note: "three\nfour" },
          { name: "gamma" },
        ]}
      />,
    )

    fireEvent.click(screen.getByRole("button", { name: "Copy TSV" }))

    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith(
        "Name\tNote\nalpha\tone two\nbeta\tthree four\ngamma\t",
      ),
    )
  })

  it("cycles datasets on Regenerate and wraps around", async () => {
    const onDatasetChange = vi.fn()
    const onRegenerate = vi.fn()

    render(
      <GeneratedTableCard
        datasets={DATASETS}
        onDatasetChange={onDatasetChange}
        onRegenerate={onRegenerate}
      />,
    )

    expect(screen.getByText("Q3 relay usage")).toBeTruthy()
    expect(screen.getByText("relay-07")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Regenerate" }))

    expect(
      await screen.findByText("Support tickets by topic"),
    ).toBeTruthy()
    expect(screen.getByText("Billing")).toBeTruthy()
    expect(screen.queryByText("relay-07")).toBeNull()
    expect(
      screen.getByText("Generated from the help desk"),
    ).toBeTruthy()
    expect(onDatasetChange).toHaveBeenCalledWith(DATASETS[1], 1)
    expect(onRegenerate).toHaveBeenCalledWith(DATASETS[1], 1)

    fireEvent.click(screen.getByRole("button", { name: "Regenerate" }))
    expect(await screen.findByText("Deploy frequency")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Regenerate" }))
    expect(await screen.findByText("Q3 relay usage")).toBeTruthy()
    expect(onDatasetChange).toHaveBeenLastCalledWith(DATASETS[0], 0)
  })

  it("copies the active dataset TSV after regenerating", async () => {
    const writeText = stubClipboard()

    render(<GeneratedTableCard datasets={DATASETS} />)

    fireEvent.click(screen.getByRole("button", { name: "Regenerate" }))
    expect(
      await screen.findByText("Support tickets by topic"),
    ).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Copy TSV" }))

    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith(
        "Topic\tTickets\nBilling\t142\nAccess\t97",
      ),
    )
  })

  it("respects controlled datasetIndex and only reports the next dataset", async () => {
    const onDatasetChange = vi.fn()

    render(
      <GeneratedTableCard
        datasets={DATASETS}
        datasetIndex={1}
        onDatasetChange={onDatasetChange}
      />,
    )

    expect(screen.getByText("Support tickets by topic")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Regenerate" }))

    expect(onDatasetChange).toHaveBeenCalledWith(DATASETS[2], 2)
    // Controlled: the parent owns the index, so the visible table stays put.
    expect(screen.getByText("Support tickets by topic")).toBeTruthy()
  })

  it("hides Regenerate without datasets and renders the empty state", () => {
    render(
      <GeneratedTableCard
        title="Empty result"
        columns={COLUMNS}
        rows={[]}
      />,
    )

    expect(screen.queryByRole("button", { name: "Regenerate" })).toBeNull()
    expect(screen.getByText("0 rows")).toBeTruthy()
    expect(
      screen.getByText("No rows in this generated table yet."),
    ).toBeTruthy()
  })

  it("disables footer actions when disabled", () => {
    render(
      <GeneratedTableCard
        datasets={DATASETS}
        disabled
      />,
    )

    expect(screen.getByRole("button", { name: "Copy TSV" })).toHaveProperty(
      "disabled",
      true,
    )
    expect(
      screen.getByRole("button", { name: "Regenerate" }),
    ).toHaveProperty("disabled", true)
  })

  it("applies the quiet variant without the default card surface", () => {
    const { container } = render(
      <GeneratedTableCard
        title="Quiet table"
        columns={COLUMNS}
        rows={ROWS}
        variant="quiet"
        size="sm"
      />,
    )

    const root = container.querySelector(
      '[data-slot="generated-table-card"]',
    )
    expect(root?.className).toContain("bg-muted/35")
    expect(root?.className).toContain("p-3")
  })

  it("renders the interactive example with a working Regenerate", async () => {
    render(<Example />)

    expect(screen.getByText("Q3 relay usage")).toBeTruthy()
    expect(screen.getByText("Empty result")).toBeTruthy()

    const regenerates = screen.getAllByRole("button", {
      name: "Regenerate",
    })
    expect(regenerates).toHaveLength(1)

    fireEvent.click(regenerates[0] as HTMLElement)

    expect(
      await screen.findByText("Support tickets by topic"),
    ).toBeTruthy()
    expect(screen.getByText(/Regenerated · Support tickets by topic/)).toBeTruthy()
  })
})

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed states without touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

describe("Generated Table Card living example", () => {
  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("pauses on hover when motion is allowed", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")

    fireEvent.pointerEnter(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("paused")

    fireEvent.pointerLeave(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("on")
  })
})

describe("GeneratedTableCard interaction upgrade", () => {
  it("stages the table surface on dataset change and gives Copy a 44px height", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="generated-table-card-scroll"]')?.className).toContain("s02-pop-in")
    expect(screen.getAllByRole("button", { name: /Copy TSV/ })[0]?.className).toContain("min-h-11")
  })
})
