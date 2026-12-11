import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { VerificationInput } from "./verification-input"

afterEach(cleanup)

function boxes(container: HTMLElement): HTMLInputElement[] {
  return [...container.querySelectorAll<HTMLInputElement>('input[data-slot="verification-input-box"]')]
}

describe("VerificationInput", () => {
  it("auto-verifies a pasted correct code and shows success", async () => {
    const onVerify = vi.fn(async (code: string) => code === "482916")
    const { container } = render(<VerificationInput label="Verification code" onVerify={onVerify} />)
    const all = boxes(container)
    fireEvent.paste(all[0] as HTMLInputElement, { clipboardData: { getData: () => "482916" } })
    expect(await screen.findByText("Code verified")).toBeTruthy()
    expect(onVerify).toHaveBeenCalledWith("482916")
  })

  it("shows an error for a wrong code", async () => {
    const onVerify = vi.fn(async (code: string) => code === "482916")
    const { container } = render(<VerificationInput label="Verification code" onVerify={onVerify} />)
    fireEvent.paste(boxes(container)[0] as HTMLInputElement, { clipboardData: { getData: () => "111111" } })
    expect(await screen.findByText("Incorrect code. Try again.")).toBeTruthy()
    expect((boxes(container)[0] as HTMLInputElement).getAttribute("aria-invalid")).toBe("true")
  })

  it("verifies on button click when autoVerify is off and resends", async () => {
    const onVerify = vi.fn(async () => true)
    const onResend = vi.fn()
    const { container } = render(
      <VerificationInput label="Code" onVerify={onVerify} autoVerify={false} onResend={onResend} />
    )
    const verify = screen.getByRole("button", { name: "Verify" }) as HTMLButtonElement
    expect(verify.disabled).toBe(true)
    fireEvent.paste(boxes(container)[0] as HTMLInputElement, { clipboardData: { getData: () => "482916" } })
    await waitFor(() => expect(verify.disabled).toBe(false))
    fireEvent.click(verify)
    expect(await screen.findByText("Code verified")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Resend code" }))
    expect(onResend).toHaveBeenCalledTimes(1)
  })

  it("respects a controlled status prop", () => {
    render(<VerificationInput label="Code" status="error" />)
    expect(screen.getByText("Incorrect code. Try again.")).toBeTruthy()
    expect(screen.getByRole("status").textContent).toContain("Incorrect")
  })

  describe("micro-interactions", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    function allowMotion() {
      // tests/setup.ts reports reduced-motion as matching; the shake is
      // (correctly) skipped under it, so opt into motion for this suite.
      vi.spyOn(window, "matchMedia").mockImplementation(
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
          }) as MediaQueryList,
      )
    }

    it("shakes exactly once when verification enters the error state", () => {
      allowMotion()
      vi.useFakeTimers()
      const { container, rerender } = render(<VerificationInput label="Code" status="idle" />)
      const root = container.querySelector('[data-slot="verification-input"]') as HTMLElement
      expect(root.getAttribute("data-shaking")).toBeNull()

      rerender(<VerificationInput label="Code" status="error" />)
      expect(root.getAttribute("data-shaking")).toBe("true")
      expect(root.getAttribute("data-status")).toBe("error")
      act(() => {
        vi.advanceTimersByTime(200)
      })
      expect(root.getAttribute("data-shaking")).toBeNull()
      act(() => {
        vi.advanceTimersByTime(1000)
      })
      expect(root.getAttribute("data-shaking")).toBeNull()
    })

    it("pops the status message on change and marks filled boxes", async () => {
      const onVerify = vi.fn(async () => true)
      const { container } = render(<VerificationInput label="Code" onVerify={onVerify} />)
      fireEvent.paste(boxes(container)[0] as HTMLInputElement, { clipboardData: { getData: () => "4829" } })
      expect(boxes(container).filter((box) => box.getAttribute("data-filled") === "true")).toHaveLength(4)

      fireEvent.paste(boxes(container)[0] as HTMLInputElement, { clipboardData: { getData: () => "482916" } })
      expect(await screen.findByText("Code verified")).toBeTruthy()
      const status = container.querySelector('[data-slot="verification-input-status"]')
      expect(status?.querySelector(".s02-pop-in")?.textContent).toContain("Code verified")
    })

    it("gives Verify and Resend 44px press-polished targets", () => {
      render(<VerificationInput label="Code" onVerify={async () => true} onResend={() => {}} />)
      for (const name of ["Verify", "Resend code"]) {
        const button = screen.getByRole("button", { name })
        expect(button.className).toContain("min-h-11")
        expect(button.className).toContain("active:scale-[0.98]")
      }
    })
  })
})
