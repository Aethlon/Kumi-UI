import { act, renderHook } from "@testing-library/react"
import { useLongPress } from "@kumi/hooks"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

function pointer(overrides: Record<string, number> = {}) {
  return {
    button: 0,
    clientX: 0,
    clientY: 0,
    ...overrides,
  } as unknown as React.PointerEvent
}

function key(overrides: Partial<React.KeyboardEvent> = {}) {
  return {
    key: "",
    shiftKey: false,
    preventDefault: vi.fn(),
    ...overrides,
  } as unknown as React.KeyboardEvent
}

describe("useLongPress", () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it("commits after the threshold while held", () => {
    const onLongPress = vi.fn()
    const { result } = renderHook(() => useLongPress({ onLongPress, threshold: 500 }))

    act(() => result.current.handlers.onPointerDown(pointer()))
    expect(result.current.pressing).toBe(true)

    act(() => vi.advanceTimersByTime(499))
    expect(onLongPress).not.toHaveBeenCalled()

    act(() => vi.advanceTimersByTime(1))
    expect(onLongPress).toHaveBeenCalledTimes(1)
    expect(result.current.pressing).toBe(false)
  })

  it("cancels when the pointer moves past the tolerance", () => {
    const onLongPress = vi.fn()
    const { result } = renderHook(() => useLongPress({ onLongPress }))

    act(() => result.current.handlers.onPointerDown(pointer()))
    act(() => result.current.handlers.onPointerMove(pointer({ clientX: 12 })))
    act(() => vi.advanceTimersByTime(600))

    expect(result.current.pressing).toBe(false)
    expect(onLongPress).not.toHaveBeenCalled()
  })

  it("keeps the press alive within the tolerance", () => {
    const onLongPress = vi.fn()
    const { result } = renderHook(() => useLongPress({ onLongPress }))

    act(() => result.current.handlers.onPointerDown(pointer()))
    act(() => result.current.handlers.onPointerMove(pointer({ clientX: 4, clientY: 3 })))
    act(() => vi.advanceTimersByTime(600))

    expect(onLongPress).toHaveBeenCalledTimes(1)
  })

  it("cancels on release, pointer cancel, leave and Escape", () => {
    const onLongPress = vi.fn()
    for (const cancel of ["onPointerUp", "onPointerCancel", "onPointerLeave"] as const) {
      const { result } = renderHook(() => useLongPress({ onLongPress }))
      act(() => result.current.handlers.onPointerDown(pointer()))
      act(() => result.current.handlers[cancel](pointer()))
      act(() => vi.advanceTimersByTime(600))
      expect(onLongPress).not.toHaveBeenCalled()
    }

    const { result } = renderHook(() => useLongPress({ onLongPress }))
    act(() => result.current.handlers.onPointerDown(pointer()))
    act(() => result.current.handlers.onKeyDown(key({ key: "Escape" })))
    act(() => vi.advanceTimersByTime(600))
    expect(onLongPress).not.toHaveBeenCalled()
  })

  it("supports the keyboard equivalent (Shift+F10 and ContextMenu)", () => {
    const onLongPress = vi.fn()
    const { result } = renderHook(() => useLongPress({ onLongPress }))

    act(() => result.current.handlers.onKeyDown(key({ key: "F10", shiftKey: true })))
    act(() => result.current.handlers.onKeyDown(key({ key: "ContextMenu" })))
    expect(onLongPress).toHaveBeenCalledTimes(2)
  })

  it("swallows the click that follows a committed long press", () => {
    const onLongPress = vi.fn()
    const { result } = renderHook(() => useLongPress({ onLongPress }))

    act(() => result.current.handlers.onPointerDown(pointer()))
    act(() => vi.advanceTimersByTime(500))

    const stopPropagation = vi.fn()
    const preventDefault = vi.fn()
    act(() =>
      result.current.handlers.onClickCapture({
        preventDefault,
        stopPropagation,
      } as unknown as React.MouseEvent),
    )
    expect(preventDefault).toHaveBeenCalled()
    expect(stopPropagation).toHaveBeenCalled()

    // A normal click afterwards passes through untouched.
    const passThrough = { preventDefault: vi.fn(), stopPropagation: vi.fn() } as unknown as React.MouseEvent
    act(() => result.current.handlers.onClickCapture(passThrough))
    expect(passThrough.preventDefault).not.toHaveBeenCalled()
  })

  it("does nothing when disabled", () => {
    const onLongPress = vi.fn()
    const { result } = renderHook(() => useLongPress({ onLongPress, disabled: true }))

    act(() => result.current.handlers.onPointerDown(pointer()))
    act(() => vi.advanceTimersByTime(600))
    expect(onLongPress).not.toHaveBeenCalled()
    expect(result.current.pressing).toBe(false)
  })

  it("clamps the threshold into 300–800ms", () => {
    const low = renderHook(() => useLongPress({ threshold: 50 }))
    const high = renderHook(() => useLongPress({ threshold: 5000 }))
    expect(low.result.current.threshold).toBe(300)
    expect(high.result.current.threshold).toBe(800)
  })
})
