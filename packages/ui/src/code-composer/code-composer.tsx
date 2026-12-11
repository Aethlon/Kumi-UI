import * as React from "react"
import { CodeIcon as Code, PlusIcon as Plus } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { PromptComposer } from "../prompt-composer/prompt-composer"
import { Textarea } from "../textarea/textarea"
import { codeComposerVariants, type CodeComposerVariantProps } from "./code-composer.variants"
import type { CodeComposerProps } from "./code-composer.types"

const DEFAULT_LANGUAGES = ["TypeScript", "Python", "JSON", "CSS"]

function fence(lang: string, code: string) {
  const tag = lang.toLowerCase()
  return "```" + tag + "\n" + code.replace(/\s+$/, "") + "\n```"
}

function CodeComposer({
  className, variant, size, value, defaultValue = "", defaultCode = "",
  languages = DEFAULT_LANGUAGES, defaultLanguage = "TypeScript",
  placeholder = "Describe what this code should do\u2026", disabled = false,
  onValueChange, onCodeChange, onLanguageChange, onSubmit, id,
}: CodeComposerProps & CodeComposerVariantProps) {
  const [internalPrompt, setInternalPrompt] = React.useState(defaultValue)
  const [code, setCode] = React.useState(defaultCode)
  const [language, setLanguage] = React.useState(
    languages.includes(defaultLanguage) ? defaultLanguage : (languages[0] ?? "TypeScript"),
  )
  const prompt = value ?? internalPrompt
  const hasCode = code.trim().length > 0

  function setPrompt(next: string) {
    if (value === undefined) setInternalPrompt(next)
    onValueChange?.(next)
  }

  function pick(next: string) {
    setLanguage(next)
    onLanguageChange?.(next)
  }

  function insertBlock() {
    if (!hasCode) return
    const block = fence(language, code)
    setPrompt(prompt.trim() ? `${prompt.replace(/\s+$/, "")}\n\n${block}` : block)
  }

  return (
    <div
      id={id}
      data-slot="code-composer"
      data-state={hasCode ? "ready" : "empty"}
      className={cn(codeComposerVariants({ variant, size }), className)}
    >
      <div className="mb-2 flex min-w-0 flex-wrap items-center gap-1.5 px-0.5">
        <span className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Code size={14} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">Code</span>
        </span>
        <span role="group" aria-label="Code language" className="ml-auto flex min-w-0 flex-wrap items-center gap-1">
          {languages.map((lang) => {
            const active = lang === language
            return (
              <Button
                key={lang} type="button" size="xs" variant={active ? "secondary" : "ghost"}
                aria-pressed={active} disabled={disabled} onClick={() => pick(lang)}
                className="font-dotmatrix text-[0.65rem]"
              >
                {lang}
              </Button>
            )
          })}
        </span>
        <span data-slot="code-composer-language" aria-live="polite" className="hidden shrink-0 rounded-md bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground sm:inline-block">
          {language.toLowerCase()}
        </span>
      </div>

      <Textarea
        value={code}
        onChange={(e) => { setCode(e.target.value); onCodeChange?.(e.target.value) }}
        placeholder={`// paste or write ${language.toLowerCase()} here\u2026`}
        aria-label="Code snippet"
        disabled={disabled}
        rows={3}
        spellCheck={false}
        className="mb-2 min-h-20 w-full min-w-0 resize-y overscroll-contain font-dotmatrix text-[0.8rem]"
      />

      <PromptComposer
        value={prompt}
        onValueChange={setPrompt}
        onSubmit={(text) => onSubmit?.({ prompt: text, code: code.trim(), language })}
        placeholder={placeholder}
        disabled={disabled}
        leftActions={
          <Button type="button" variant="secondary" size="sm" disabled={disabled || !hasCode} onClick={insertBlock} className="gap-1">
            <Plus size={13} weight="light" aria-hidden /> Insert code block
          </Button>
        }
        footer={
          <span key={hasCode ? "ready" : "empty"} className="s02-pop-in truncate">
            {hasCode ? `${language.toUpperCase()} \u00b7 READY TO INSERT` : "WRITE CODE ABOVE \u00b7 OR JUST DESCRIBE IT"}
          </span>
        }
      />
    </div>
  )
}

export { CodeComposer }
