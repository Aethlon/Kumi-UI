"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { CheckIcon as Check, Loader2Icon as CircleNotch, InfoIcon as Info } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import {
  Toast,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  createToastManager,
} from "../toast/toast"

/** One seeded notification in the deck. */
interface StackToast {
  id: string
  title: string
  status: "loading" | "done" | "info"
  detail?: string
}

const STATUS_TYPE: Record<StackToast["status"], string> = {
  loading: "loading",
  done: "success",
  info: "info",
}

function ToastIcon({ type }: { type: string | undefined }) {
  if (type === "loading") {
    return (
      <CircleNotch
        size={15}
        weight="light"
        className="shrink-0 animate-spin text-foreground motion-reduce:animate-none"
        aria-hidden
      />
    )
  }
  if (type === "info") {
    return <Info size={15} weight="light" className="shrink-0 text-brand" aria-hidden />
  }
  return <Check size={15} weight="light" className="shrink-0 text-rx-emerald" aria-hidden />
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()

  return toasts.map((item) => (
    <Toast key={item.id} toast={item}>
      <ToastContent>
        <ToastIcon type={item.type} />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <ToastTitle className="truncate text-xs" />
          <ToastDescription className="truncate font-dotmatrix text-[0.65rem]" />
        </div>
        <ToastClose />
      </ToastContent>
    </Toast>
  ))
}

function Toaster({
  initialToasts = [
    { id: "t1", title: "Migration verified", status: "done", detail: "42/42 specs passed" },
    { id: "t2", title: "Pushing canary build #420", status: "loading", detail: "eu-west-1 ingress" },
  ],
  className,
}: {
  initialToasts?: StackToast[]
  className?: string
}) {
  const [manager] = React.useState(() => createToastManager())
  const initialRef = React.useRef(initialToasts)
  const seededRef = React.useRef(false)
  const timerRef = React.useRef<number | undefined>(undefined)

  React.useEffect(() => {
    const instance = manager
    if (!seededRef.current) {
      seededRef.current = true
      for (const item of initialRef.current) {
        instance.add({
          id: item.id,
          title: item.title,
          description: item.detail,
          type: STATUS_TYPE[item.status],
          timeout: 0,
        })
      }
    }
    return () => {
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current)
      instance.close()
    }
  }, [manager])

  function pushPromiseToast() {
    const id = manager.add({
      title: "Syncing trace archive…",
      description: "1.2 MB payload",
      type: "loading",
      timeout: 0,
    })
    timerRef.current = window.setTimeout(() => {
      manager.update(id, {
        title: "Trace archive synced",
        description: "Committed",
        type: "success",
        timeout: 4000,
      })
    }, 900)
  }

  return (
    <div data-slot="toaster" className={cn("flex w-full max-w-sm flex-col gap-3", className)}>
      <div className="flex items-center justify-between gap-2">
        <Button size="xs" variant="secondary" className="min-h-11" onClick={pushPromiseToast}>
          Trigger promise toast
        </Button>
        <Button size="xs" variant="ghost" className="min-h-11" onClick={() => manager.close()}>
          Clear all
        </Button>
      </div>
      <ToastProvider toastManager={manager} limit={2} timeout={5000}>
        <ToastPrimitive.Viewport
          data-slot="toaster-viewport"
          className="relative flex min-h-32 w-full flex-col justify-end overflow-hidden outline-none"
        >
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastProvider>
    </div>
  )
}

export { Toaster }
export type { StackToast }
