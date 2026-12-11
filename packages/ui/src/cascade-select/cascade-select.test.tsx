import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CascadeSelect } from "./cascade-select"

const PARENTS = [
  { value: "fruit", label: "Fruit" },
  { value: "veg", label: "Vegetables" },
]
const CHILDREN = {
  fruit: [
    { value: "apple", label: "Apple" },
    { value: "banana", label: "Banana" },
  ],
  veg: [{ value: "carrot", label: "Carrot" }],
}

afterEach(cleanup)

describe("CascadeSelect", () => {
  it("keeps the child select disabled until a parent is chosen", () => {
    render(<CascadeSelect parents={PARENTS} childrenByParent={CHILDREN} />)
    expect((screen.getByLabelText("Subcategory") as HTMLSelectElement).disabled).toBe(true)
  })

  it("populates children after choosing a parent", () => {
    render(<CascadeSelect parents={PARENTS} childrenByParent={CHILDREN} />)
    fireEvent.change(screen.getByLabelText("Category"), { target: { value: "fruit" } })
    const child = screen.getByLabelText("Subcategory") as HTMLSelectElement
    expect(child.disabled).toBe(false)
    expect(screen.getByRole("option", { name: "Banana" })).toBeTruthy()
  })

  it("resets the child when the parent changes", () => {
    const onChildChange = vi.fn()
    const onParentChange = vi.fn()
    render(
      <CascadeSelect
        parents={PARENTS}
        childrenByParent={CHILDREN}
        onParentChange={onParentChange}
        onChildChange={onChildChange}
      />,
    )
    fireEvent.change(screen.getByLabelText("Category"), { target: { value: "fruit" } })
    fireEvent.change(screen.getByLabelText("Subcategory"), { target: { value: "apple" } })
    expect((screen.getByLabelText("Subcategory") as HTMLSelectElement).value).toBe("apple")
    fireEvent.change(screen.getByLabelText("Category"), { target: { value: "veg" } })
    expect(onParentChange).toHaveBeenCalledWith("veg")
    expect(onChildChange).toHaveBeenLastCalledWith("")
    expect((screen.getByLabelText("Subcategory") as HTMLSelectElement).value).toBe("")
    expect(screen.queryByRole("option", { name: "Apple" })).toBeNull()
  })

  it("gives both controls 44px touch height and restages the path readout", () => {
    render(<CascadeSelect parents={PARENTS} childrenByParent={CHILDREN} />)
    const parent = screen.getByLabelText("Category") as HTMLSelectElement
    expect(parent.className).toContain("min-h-11")
    expect(parent.className).toContain("touch-manipulation")
    expect(parent.className).toContain("sm:min-h-0")

    fireEvent.change(parent, { target: { value: "fruit" } })
    fireEvent.change(screen.getByLabelText("Subcategory"), { target: { value: "apple" } })
    const status = screen.getByRole("status")
    expect(status.className).toContain("s02-pop-in")
    expect(status.textContent).toContain("FRUIT / APPLE")
  })
})
