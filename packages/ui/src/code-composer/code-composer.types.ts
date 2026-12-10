export interface CodeComposerPayload {
  prompt: string
  code: string
  language: string
}

export interface CodeComposerProps {
  value?: string
  defaultValue?: string
  defaultCode?: string
  /** Language chip options. Defaults to TypeScript, Python, JSON, CSS. */
  languages?: string[]
  defaultLanguage?: string
  placeholder?: string
  disabled?: boolean
  onValueChange?: (value: string) => void
  onCodeChange?: (code: string) => void
  onLanguageChange?: (language: string) => void
  /** Fires with prompt text, code snippet and active language. */
  onSubmit?: (payload: CodeComposerPayload) => void
  className?: string
  id?: string
}
