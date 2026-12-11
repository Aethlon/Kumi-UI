import { ArrowBendUpLeftIcon as ArrowBendUpLeft, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { PromptComposer } from "../prompt-composer/prompt-composer"
import { replyBoxVariants, type ReplyBoxVariantProps } from "./reply-box.variants"
import type { ReplyBoxProps } from "./reply-box.types"

function ReplyBox({
  className, variant, size, quotedAuthor, quotedText, quotedTime,
  value, defaultValue, placeholder, disabled = false,
  onValueChange, onSubmit, onQuoteRemove, onCancel, id,
}: ReplyBoxProps & ReplyBoxVariantProps) {
  return (
    <div id={id} data-slot="reply-box" className={cn(replyBoxVariants({ variant, size }), className)}>
      <div
        data-slot="reply-box-quote"
        className="mb-2 flex min-w-0 items-start gap-2 rounded-r-lg border-l-2 border-brand/60 bg-muted/60 px-2.5 py-2"
      >
        <ArrowBendUpLeft size={14} weight="light" aria-hidden className="mt-0.5 shrink-0 text-brand" />
        <div className="min-w-0 flex-1">
          <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
            <span className="truncate">{quotedAuthor}</span>
            {quotedTime ? (
              <span className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">{quotedTime}</span>
            ) : null}
          </p>
          <p className="line-clamp-3 min-w-0 text-sm font-normal wrap-break-word text-muted-foreground">{quotedText}</p>
        </div>
        {onQuoteRemove ? (
          <Button type="button" variant="ghost" size="icon-xs" aria-label="Remove quoted message" onClick={onQuoteRemove} className="shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] max-sm:min-h-11 max-sm:min-w-11">
            <X size={14} weight="light" aria-hidden />
          </Button>
        ) : null}
      </div>
      <PromptComposer
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        onSubmit={onSubmit}
        placeholder={placeholder ?? `Reply to ${quotedAuthor}\u2026`}
        disabled={disabled}
        footer={
          <span className="flex min-w-0 items-center gap-1.5">
            <ArrowBendUpLeft size={12} weight="light" aria-hidden className="shrink-0" />
            <span className="truncate">REPLYING TO {quotedAuthor.toUpperCase()}</span>
          </span>
        }
        leftActions={
          onCancel ? (
            <Button type="button" variant="ghost" size="sm" onClick={onCancel} className="shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] max-sm:min-h-11">
              Cancel
            </Button>
          ) : undefined
        }
      />
    </div>
  )
}

export { ReplyBox }
