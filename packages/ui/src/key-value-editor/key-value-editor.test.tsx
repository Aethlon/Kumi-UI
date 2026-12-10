import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { KeyValueEditor } from "./key-value-editor"

afterEach(cleanup)

describe("KeyValueEditor", () => {
  it("updates a key and its value", () => {
    const onValueChange = vi.fn()
    render(<KeyValueEditor label="Headers" defaultValue={[{ id: "a", key: "Accept", value: "json" }]} onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Headers key 1"), { target: { value: "Content-Type" } })
    expect(onValueChange).toHaveBeenCalledWith([{ id: "a", key: "Content-Type", value: "json" }])
    fireEvent.change(screen.getByLabelText("Headers value 1"), { target: { value: "text" } })
    expect(onValueChange).toHaveBeenLastCalledWith([{ id: "a", key: "Content-Type", value: "text" }])
  })

  it("adds a blank pair and removes a row", () => {
    const onValueChange = vi.fn()
    render(<KeyValueEditor label="Headers" defaultValue={[{ id: "a", key: "Accept", value: "json" }]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Add pair" }))
    const added = onValueChange.mock.calls.at(-1)?.[0] as Array<{ key: string; value: string }>
    expect(added).toHaveLength(2)
    expect(added[1].key).toBe("")
    fireEvent.click(screen.getByRole("button", { name: "Remove Headers pair 1" }))
    const last = onValueChange.mock.calls.at(-1)?.[0] as unknown[]
    expect(last).toHaveLength(1)
  })
})
