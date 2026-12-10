import { cn } from "@kumi/utils"

import { Kbd } from "../kbd/kbd"
import { composerFooterBarVariants, type ComposerFooterBarVariantProps } from "./composer-footer-bar.variants"
import type { ComposerFooterBarProps } from "./composer-footer-bar.types"

function ComposerFooterBar({
  className,
  variant,
  size,
  hint,
  showKeyboardHints = true,
  counter,
  actions,
  children,
  ...props
}: ComposerFooterBarProps & ComposerFooterBarVariantProps) {
  const rightActions = actions ?? children

  return (
    <div
      data-slot="composer-footer-bar"
      className={cn(composerFooterBarVariants({ variant, size }), className)}
      {...props}
    >
      <span className="flex min-w-0 items-center gap-1.5 transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none">
        {hint ??
          (showKeyboardHints ? (
            <>
              <Kbd className="px-1 py-0 text-[0.65rem]">↵</Kbd>
              <span className="truncate">send</span>
              <Kbd className="px-1 py-0 text-[0.65rem]">⇧↵</Kbd>
              <span className="hidden truncate sm:inline">new line</span>
            </>
          ) : null)}
      </span>
      {(counter || rightActions) ? (
        <span className="ml-auto flex shrink-0 items-center gap-2">
          {counter ? (
            <span
              data-slot="composer-footer-bar-counter"
              className="tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
              {counter}
            </span>
          ) : null}
          {rightActions}
        </span>
      ) : null}
    </div>
  )
}

export { ComposerFooterBar }
