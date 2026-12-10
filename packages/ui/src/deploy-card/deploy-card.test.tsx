import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { DeployCard } from "./deploy-card"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe("DeployCard", () => {
  it("renders environment, target, version and status", () => {
    const { container } = render(
      <DeployCard
        title="api-gateway"
        environment="Production"
        target="eks-eu-west-1"
        version="v2.4.1"
        region="eu-west-1"
        deployedAt="08:42"
        status="live"
      />,
    )
    expect(container.querySelector('[data-slot="deploy-card"]')).toBeTruthy()
    expect(screen.getByText("api-gateway")).toBeTruthy()
    expect(screen.getAllByText("Production").length).toBeGreaterThan(0)
    expect(screen.getByText("eks-eu-west-1")).toBeTruthy()
    expect(screen.getByText("v2.4.1")).toBeTruthy()
    expect(screen.getByText("eu-west-1")).toBeTruthy()
    expect(screen.getByText("08:42")).toBeTruthy()
    expect(screen.getByText("Live")).toBeTruthy()
  })

  it("requires confirmation before rolling back, and cancels cleanly", () => {
    const onRollback = vi.fn()
    render(
      <DeployCard title="api-gateway" environment="Production" status="live" onRollback={onRollback} />,
    )

    fireEvent.click(screen.getByRole("button", { name: /Roll back/ }))
    expect(screen.getByText(/Roll back api-gateway in Production/)).toBeTruthy()
    expect(onRollback).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole("button", { name: /Cancel/ }))
    expect(onRollback).not.toHaveBeenCalled()
    expect(screen.queryByRole("button", { name: /Confirm rollback/ })).toBeNull()
  })

  it("confirms rollback once and shows the rolling-back state", () => {
    const onRollback = vi.fn()
    const { container } = render(
      <DeployCard title="api-gateway" environment="Production" status="live" onRollback={onRollback} />,
    )

    fireEvent.click(screen.getByRole("button", { name: /Roll back/ }))
    fireEvent.click(screen.getByRole("button", { name: /Confirm rollback/ }))

    expect(onRollback).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="deploy-card"]')?.getAttribute("data-status")).toBe(
      "rolling-back",
    )
    expect(screen.getByText(/Rolling back to the previous release/)).toBeTruthy()
  })

  it("shows progress while deploying and hides rollback when not live", () => {
    const onRollback = vi.fn()
    const { container } = render(
      <DeployCard
        title="api-gateway"
        environment="Staging"
        status="deploying"
        progress={64}
        onRollback={onRollback}
      />,
    )
    expect(container.querySelector('[role="progressbar"]')?.getAttribute("aria-valuenow")).toBe("64")
    expect(screen.queryByRole("button", { name: /Roll back/ })).toBeNull()
  })

  it("does not offer rollback without a handler or when disabled", () => {
    const { rerender } = render(
      <DeployCard title="api-gateway" environment="Production" status="live" />,
    )
    expect(screen.queryByRole("button", { name: /Roll back/ })).toBeNull()

    rerender(
      <DeployCard title="api-gateway" environment="Production" status="live" disabled onRollback={vi.fn()} />,
    )
    expect(screen.queryByRole("button", { name: /Roll back/ })).toBeNull()
  })
})
