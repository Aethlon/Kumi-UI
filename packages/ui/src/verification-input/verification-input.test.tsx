import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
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
})
