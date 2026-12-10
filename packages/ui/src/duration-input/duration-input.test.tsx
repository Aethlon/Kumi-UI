import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DurationInput } from "./duration-input"

afterEach(cleanup)

describe("DurationInput", () => {
  it("renders hour/minute/second segments with a formatted readout", () => {
    render(<DurationInput label="Session length" defaultValue={5400} />)
    expect((screen.getByLabelText("Hours") as HTMLInputElement).value).toBe("1")
    expect((screen.getByLabelText("Minutes") as HTMLInputElement).value).toBe("30")
    expect(screen.getByText("1h 30m 0s · 5400s")).toBeTruthy()
  })

  it("emits total seconds when a segment changes", () => {
    const onValueChange = vi.fn()
    render(<DurationInput label="Session length" defaultValue={5400} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Hours"), { target: { value: "2" } })
    expect(onValueChange).toHaveBeenCalledWith(9000)
  })

  it("clamps minutes at 59", () => {
    const onValueChange = vi.fn()
    render(<DurationInput label="Session length" defaultValue={0} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Minutes"), { target: { value: "99" } })
    expect(onValueChange).toHaveBeenCalledWith(3540)
  })

  it("hides seconds when showSeconds is false and blocks edits when disabled", () => {
    const onValueChange = vi.fn()
    render(<DurationInput label="Session length" defaultValue={3720} showSeconds={false} disabled onValueChange={onValueChange} />)
    expect(screen.queryByLabelText("Seconds")).toBeNull()
    fireEvent.change(screen.getByLabelText("Hours"), { target: { value: "5" } })
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
