import * as React from "react"

import { WordCount } from "@kumi/ui/word-count"
import { Button } from "@kumi/ui/button"
import { Textarea } from "@kumi/ui/textarea"

const SAMPLE =
  "Summarize the relay logs from this morning, highlighting anything that needs a human decision before the next deploy window opens."

export default function WordCountDemo() {
  const [value, setValue] = React.useState(SAMPLE)
  const [strict, setStrict] = React.useState(false)
  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="grid gap-1.5">
        <label htmlFor="word-count-demo-field" className="text-xs font-normal text-muted-foreground">
          Prompt
        </label>
        <Textarea id="word-count-demo-field" value={value} rows={4} onChange={(event) => setValue(event.target.value)} />
      </div>
      <WordCount value={value} maxWords={strict ? 20 : undefined} maxCharacters={strict ? 120 : undefined} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={strict} onClick={() => setStrict((v) => !v)}>
          {strict ? "Remove limits" : "Apply limits"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setValue("")}>
          Clear text
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setValue(SAMPLE)}>
          Restore sample
        </Button>
      </div>
    </div>
  )
}
