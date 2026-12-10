export interface LanguageOption {
  /** Locale id used as the switcher value, e.g. `"en"`. */
  id: string
  /** Display code shown in dotmatrix, e.g. `"EN"`. */
  code: string
  /** Language name shown in the trigger/menu, e.g. `"English"`. */
  label: string
}

export interface LanguageSwitcherProps {
  /** Languages to offer. Defaults to a small built-in set. */
  languages?: LanguageOption[]
  /** Controlled active language id. */
  value?: string
  /** Uncontrolled initial language id. Defaults to the first option. */
  defaultValue?: string
  /** Fired with the chosen id and option. */
  onValueChange?: (id: string, language: LanguageOption) => void
  /** Accessible name of the trigger. Defaults to `"Switch language"`. */
  label?: string
  disabled?: boolean
  id?: string
  className?: string
}
