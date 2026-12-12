import * as React from "react"

import { Button } from "@kumi/ui/button"

import { StatusMatrix, type StatusCellState, type StatusMatrixRow } from "@kumi/ui/status-matrix"

const CELLS_PER_ROW = 35

function generatedCells(serviceIndex: number): StatusCellState[] {
  return Array.from({ length: CELLS_PER_ROW }, (_, period) => {
    if (serviceIndex === 3 && (period === 12 || period === 13)) return "down"
    if (serviceIndex === 1 && period === 20) return "down"
    if (serviceIndex === 4 && period >= 33) return "nodata"
    if (serviceIndex === 2 && period === 8) return "degraded"
    if (serviceIndex === 0 && period === 27) return "degraded"
    if (serviceIndex === 4 && period === 17) return "degraded"
    return "ok"
  })
}

const INITIAL_ROWS: StatusMatrixRow[] = [
  { id: "api", name: "API gateway", uptime: "99.95%", cells: generatedCells(0) },
  { id: "auth", name: "Auth", uptime: "99.9%", cells: generatedCells(1) },
  { id: "billing", name: "Billing", uptime: "99.8%", cells: generatedCells(2) },
  { id: "search", name: "Search", uptime: "97.4%", cells: generatedCells(3) },
  { id: "notify", name: "Notify", uptime: "99.6%", cells: generatedCells(4) },
]

function StatusMatrixExample() {
  const [rows, setRows] = React.useState(INITIAL_ROWS)
  const [step, setStep] = React.useState(0)

  function simulateIncident() {
    const cellsPerRow = INITIAL_ROWS[0]?.cells.length ?? 0
    const totalCells = rows.length * cellsPerRow
    if (!totalCells) return
    const flatIndex = (totalCells - 1 - step) % totalCells
    const rowIndex = Math.floor(flatIndex / cellsPerRow)
    const cellIndex = flatIndex % cellsPerRow
    setRows((current) =>
      current.map((row, index) =>
        index !== rowIndex
          ? row
          : {
              ...row,
              cells: row.cells.map((cell, period) =>
                period === cellIndex ? ("down" as const) : cell,
              ),
            },
      ),
    )
    setStep((current) => current + 1)
  }

  function reset() {
    setRows(INITIAL_ROWS)
    setStep(0)
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <StatusMatrix rows={rows} title="Service status" />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" onClick={simulateIncident} className="min-h-11">
          Simulate incident
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={reset}
          className="min-h-11"
        >
          Reset
        </Button>
      </div>
    </div>
  )
}

export default StatusMatrixExample
