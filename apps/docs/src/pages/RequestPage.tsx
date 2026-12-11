import { useEffect, useMemo, useState } from "react"
import {
  ArrowSquareOutIcon as ArrowSquareOut,
  CheckIcon as Check,
  CircleCheckIcon as CheckCircle,
  CopyIcon as Copy,
  ListChecksIcon as ListChecks,
  PaperPlaneTiltIcon as PaperPlaneTilt,
} from "@kumi/icons"

import { Button } from "@kumi/ui/button"
import { Field } from "@kumi/ui/field"
import { Input } from "@kumi/ui/input"
import { Textarea } from "@kumi/ui/textarea"
import { cn } from "@kumi/utils"

import { CATALOG } from "../catalog"

/*
 * Request a component — a form that builds a prefilled GitHub issue.
 * Nothing is submitted from this page: the submit action opens
 * github.com/Aethlon/Kumi-UI/issues/new with the title, body and labels
 * already filled in, and the same URL stays visible below as a fallback
 * link with a copy button. Slug suggestions come from the catalog only
 * (apps/docs/src/catalog.ts), never from the demo registry.
 */

const ISSUES_NEW_URL = "https://github.com/Aethlon/Kumi-UI/issues/new"

type RequestType = "new" | "enhance" | "bug"
type Priority = "" | "low" | "normal" | "high"

const REQUEST_TYPES: { value: RequestType; label: string; issueLabel: string }[] = [
  { value: "new", label: "New component", issueLabel: "enhancement" },
  { value: "enhance", label: "Enhance existing", issueLabel: "enhancement" },
  { value: "bug", label: "Bug", issueLabel: "bug" },
]

const PRIORITIES: { value: Priority; label: string }[] = [
  { value: "", label: "Not set" },
  { value: "low", label: "Low" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "High" },
]

const CHECKLIST: { title: string; detail: string }[] = [
  {
    title: "One problem",
    detail: "Ask for a single component or fix per request, so it can be scoped and shipped on its own.",
  },
  {
    title: "The component slug",
    detail: "Name the existing slug where one applies — start typing above and pick from the catalog.",
  },
  {
    title: "Expected behavior",
    detail: "Say what should happen: states, keyboard behavior, and what success looks like.",
  },
  {
    title: "A minimal example",
    detail: "A short snippet or sketch of the usage you want to write is worth a paragraph of prose.",
  },
]

const SLUG_OPTIONS = Object.keys(CATALOG).sort((a, b) => a.localeCompare(b))
const SLUG_SET = new Set(SLUG_OPTIONS)
const DATALIST_ID = "kumi-request-component-slugs"

function radioChoiceClass(checked: boolean) {
  return cn(
    "flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-border/35 bg-background px-3 py-2 text-center text-sm font-normal text-muted-foreground transition-[background-color,color,border-color] duration-150 ease-[var(--ease-snappy)] outline-none",
    "hover:bg-accent/40 hover:text-foreground has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50",
    checked && "border-border/60 bg-accent text-foreground",
  )
}

export function RequestPage() {
  const [type, setType] = useState<RequestType>("new")
  const [componentName, setComponentName] = useState("")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState<Priority>("")
  const [touched, setTouched] = useState({
    componentName: false,
    title: false,
    description: false,
  })
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  const trimmedName = componentName.trim()
  const trimmedTitle = title.trim()
  const trimmedDescription = description.trim()
  const catalogEntry = SLUG_SET.has(trimmedName) ? CATALOG[trimmedName] : undefined

  const errors = {
    componentName:
      trimmedName.length < 2
        ? "Enter a component name or slug — at least 2 characters."
        : undefined,
    title:
      trimmedTitle.length < 4
        ? "Add a one-line title that says what you need."
        : undefined,
    description:
      trimmedDescription.length < 20
        ? "Describe the problem in a sentence or two (at least 20 characters)."
        : undefined,
  }
  const isValid = !errors.componentName && !errors.title && !errors.description

  const issue = useMemo(() => {
    const typeOption = REQUEST_TYPES.find((option) => option.value === type)!
    const issueTitle = `${typeOption.label}: ${trimmedName} — ${trimmedTitle}`
    const priorityLabel = PRIORITIES.find((option) => option.value === priority)?.label
    const bodyLines = [
      "## Request",
      "",
      `**Type:** ${typeOption.label}`,
      `**Component:** \`${trimmedName}\`${catalogEntry ? ` — [${catalogEntry.title}](https://kumi.aethlon.xyz/components/${trimmedName})` : ""}`,
      ...(priority ? [`**Priority:** ${priorityLabel}`] : []),
      "",
      "## Description",
      "",
      trimmedDescription,
      "",
      "## Checklist",
      "",
      "- [ ] One problem, scoped to a single component or fix",
      "- [ ] Component slug named above",
      "- [ ] Expected behavior and success criteria described",
      "- [ ] Minimal example included where helpful",
      "",
    ]
    const url = `${ISSUES_NEW_URL}?title=${encodeURIComponent(issueTitle)}&body=${encodeURIComponent(bodyLines.join("\n"))}&labels=${encodeURIComponent(typeOption.issueLabel)}`
    return { url, title: issueTitle }
  }, [catalogEntry, priority, trimmedDescription, trimmedName, trimmedTitle, type])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isValid) return
    setSubmitted(true)
    window.open(issue.url, "_blank", "noopener,noreferrer")
  }

  async function handleCopy() {
    if (!isValid) return
    setCopyFailed(false)
    try {
      await navigator.clipboard.writeText(issue.url)
      setCopied(true)
    } catch {
      setCopyFailed(true)
    }
  }

  const componentHint = catalogEntry
    ? `${trimmedName} · ${catalogEntry.title} · ${catalogEntry.category} — already in the catalog`
    : type === "new"
      ? "Proposed slug for the new component. Start typing to search existing slugs first."
      : "Start typing to search the catalog — or type the slug as you know it."

  return (
    <div className="flex w-full flex-col gap-8 px-5 pb-10 sm:px-8">
      <section className="flex max-w-3xl flex-col gap-3">
        <p className="text-sm font-normal leading-relaxed text-muted-foreground">
          Tell us what is missing, what should change, or what is broken. This form
          does not post anything itself — it builds a prefilled GitHub issue and
          opens it for you to review before you submit. Keep the request to the
          checklist on the right and it can be picked up and shipped as-is.
        </p>
        <p className="font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">
          {SLUG_OPTIONS.length.toLocaleString("en-US")} catalog slugs · No sign-in
          here · Opens GitHub
        </p>
      </section>

      <div className="grid w-full items-start gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="flex min-w-0 flex-col gap-6 rounded-2xl border border-border/35 bg-card p-5 sm:p-6"
        >
          <fieldset>
            <legend className="mb-2 text-xs font-normal tracking-widest text-muted-foreground uppercase">
              Request type
            </legend>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {REQUEST_TYPES.map((option) => (
                <label key={option.value} className={radioChoiceClass(type === option.value)}>
                  <input
                    type="radio"
                    name="request-type"
                    value={option.value}
                    checked={type === option.value}
                    onChange={() => setType(option.value)}
                    className="sr-only"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field
            label="Component name or slug"
            required
            htmlFor="request-component"
            hint={componentHint}
            error={touched.componentName ? errors.componentName : undefined}
          >
            <Input
              id="request-component"
              name="component"
              type="text"
              autoComplete="off"
              list={DATALIST_ID}
              value={componentName}
              onChange={(event) => setComponentName(event.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, componentName: true }))}
              placeholder="button, date-picker, or a new slug…"
              aria-invalid={touched.componentName ? Boolean(errors.componentName) : undefined}
              className="min-h-11"
            />
          </Field>
          <datalist id={DATALIST_ID}>
            {SLUG_OPTIONS.map((slug) => (
              <option key={slug} value={slug} label={CATALOG[slug]?.title} />
            ))}
          </datalist>

          <Field
            label="One-line title"
            required
            htmlFor="request-title"
            hint="The short version — what someone scanning the issue list needs to know."
            error={touched.title ? errors.title : undefined}
          >
            <Input
              id="request-title"
              name="title"
              type="text"
              autoComplete="off"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, title: true }))}
              placeholder="e.g. Add a loading state to Select"
              aria-invalid={touched.title ? Boolean(errors.title) : undefined}
              className="min-h-11"
            />
          </Field>

          <Field
            label="Description"
            required
            htmlFor="request-description"
            hint="The problem, the behavior you expect, and a minimal example if you have one."
            error={touched.description ? errors.description : undefined}
          >
            <Textarea
              id="request-description"
              name="description"
              rows={5}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, description: true }))}
              placeholder="What are you trying to do, what happens today, and what should happen instead?"
              aria-invalid={touched.description ? Boolean(errors.description) : undefined}
              className="min-h-32"
            />
          </Field>

          <fieldset>
            <legend className="mb-2 text-xs font-normal tracking-widest text-muted-foreground uppercase">
              Priority{" "}
              <span className="normal-case tracking-normal text-muted-foreground">
                (optional)
              </span>
            </legend>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {PRIORITIES.map((option) => (
                <label key={option.label} className={radioChoiceClass(priority === option.value)}>
                  <input
                    type="radio"
                    name="request-priority"
                    value={option.value}
                    checked={priority === option.value}
                    onChange={() => setPriority(option.value)}
                    className="sr-only"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-3 border-t border-border/35 pt-5 sm:flex-row sm:items-center">
            <Button
              type="submit"
              disabled={!isValid}
              className="min-h-11 w-full gap-1.5 px-4 sm:w-auto"
            >
              <PaperPlaneTilt size={16} weight="light" aria-hidden />
              Open prefilled issue on GitHub
            </Button>
            <p className="text-xs font-normal text-muted-foreground">
              {isValid
                ? "Ready — GitHub opens with everything filled in for your review."
                : "Complete the required fields to enable submit."}
            </p>
          </div>
        </form>

        <aside className="flex min-w-0 flex-col gap-4 rounded-2xl border border-border/35 bg-card p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <ListChecks size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
            <h2 className="text-base font-semibold tracking-tight text-foreground">
              What makes a good request
            </h2>
          </div>
          <ul className="flex flex-col gap-4">
            {CHECKLIST.map((item) => (
              <li key={item.title} className="flex items-start gap-2.5">
                <CheckCircle
                  size={16}
                  weight="light"
                  aria-hidden
                  className="mt-0.5 shrink-0 text-muted-foreground"
                />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-sm font-normal text-foreground">{item.title}</span>
                  <span className="text-sm font-normal leading-relaxed text-muted-foreground">
                    {item.detail}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            One request · One slug · One expected outcome
          </p>
        </aside>
      </div>

      <section
        aria-label="GitHub issue link preview"
        className="flex w-full flex-col gap-3 rounded-2xl border border-border/35 bg-card p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            Issue link preview
          </h2>
          <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            Fallback · Same URL submit opens
          </p>
        </div>

        {submitted ? (
          <p role="status" className="flex items-start gap-2 text-sm font-normal text-foreground">
            <CheckCircle size={16} weight="light" aria-hidden className="mt-0.5 shrink-0" />
            <span>
              Opening GitHub in a new tab. If it did not open, use the link below —
              it carries the same prefilled title, body and labels.
            </span>
          </p>
        ) : null}

        {isValid ? (
          <>
            <p className="min-w-0 text-sm font-normal text-muted-foreground">
              <span className="text-foreground">{issue.title}</span>
            </p>
            <a
              href={issue.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 min-w-0 rounded-lg bg-muted/45 px-3 py-2.5 text-sm font-normal break-all text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted/65 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {issue.url}
            </a>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCopy}
                className="min-h-11 gap-1.5 px-4"
                aria-live="polite"
              >
                {copied ? (
                  <Check size={16} weight="light" aria-hidden />
                ) : (
                  <Copy size={16} weight="light" aria-hidden />
                )}
                {copied ? "Copied" : "Copy issue URL"}
              </Button>
              <a
                href={issue.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/50 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <ArrowSquareOut size={16} weight="light" aria-hidden />
                Open on GitHub
              </a>
              {copyFailed ? (
                <span role="alert" className="text-sm font-normal text-destructive">
                  Copy failed — select the link above to copy it manually.
                </span>
              ) : null}
            </div>
          </>
        ) : (
          <p className="text-sm font-normal text-muted-foreground">
            Complete the required fields above and the prefilled GitHub issue URL
            will appear here, ready to open or copy.
          </p>
        )}
      </section>
    </div>
  )
}
