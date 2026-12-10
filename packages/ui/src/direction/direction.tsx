import * as React from "react"

import { cn } from "@kumi/utils"

import { directionVariants, type DirectionVariantProps } from "./direction.variants"
import type {
  DirectionContextValue,
  DirectionProviderProps,
  DirectionValue,
} from "./direction.types"

const DirectionContext = React.createContext<DirectionContextValue | null>(null)

function DirectionProvider({
  dir: dirProp,
  defaultDir = "ltr",
  onDirChange,
  variant,
  className,
  children,
  ...props
}: DirectionProviderProps & DirectionVariantProps) {
  const [internalDir, setInternalDir] = React.useState<DirectionValue>(defaultDir)
  const dir = dirProp ?? internalDir

  const value = React.useMemo<DirectionContextValue>(
    () => ({
      dir,
      setDir: (next: DirectionValue) => {
        if (dirProp === undefined) setInternalDir(next)
        onDirChange?.(next)
      },
    }),
    [dir, dirProp, onDirChange],
  )

  return (
    <DirectionContext.Provider value={value}>
      <div
        data-slot="direction"
        data-dir={dir}
        dir={dir}
        className={cn(
          directionVariants({ variant }),
          "transition-[color,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </DirectionContext.Provider>
  )
}

function useDirection(): DirectionContextValue {
  const context = React.useContext(DirectionContext)
  if (!context) {
    throw new Error("useDirection must be used within a DirectionProvider")
  }
  return context
}

function flipDirection(dir: DirectionValue): DirectionValue {
  return dir === "ltr" ? "rtl" : "ltr"
}

export { DirectionProvider, flipDirection, useDirection }
