export interface NlQueryBarProps {
  /** Additional classes merged onto the root form. */
  className?: string
  /** Form id, forwarded to the root element. */
  id?: string
  /** Accessible label for the input. Defaults to "Ask in plain language". */
  label?: string
  /** Input placeholder. */
  placeholder?: string
  /** Controlled query value. Omit for internal state. */
  value?: string
  /** Initial query value when uncontrolled. */
  defaultValue?: string
  /** Called on every keystroke with the new value. */
  onValueChange?: (value: string) => void
  /** Called with the trimmed query on submit (including suggestion picks). */
  onAsk?: (query: string) => void
  /** Suggested questions rendered as chips under the bar. */
  suggestions?: string[]
  /** Row count shown in the readout once a query is submitted. */
  resultCount?: number
  /** Disables the bar and swaps the button label to "Asking…". */
  isLoading?: boolean
}
