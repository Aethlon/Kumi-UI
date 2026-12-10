import * as React from "react"

import { PrevNext } from "@kumi/ui/prev-next"

const pages = [
  { title: "Overview", body: "How the workspace is wired together." },
  { title: "Telemetry", body: "Streaming values from active relay channels." },
  { title: "Sessions", body: "Replay a session end to end." },
]

export default function PrevNextExample() {
  const [index, setIndex] = React.useState(0)
  const page = pages[index]

  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <div className="rounded-lg border border-border/35 bg-card px-3.5 py-3">
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}
        </p>
        <h3 className="mt-1 text-sm font-semibold text-foreground">{page.title}</h3>
        <p className="mt-1 text-sm font-normal text-muted-foreground">{page.body}</p>
      </div>
      <PrevNext
        prev={{
          label: index > 0 ? pages[index - 1].title : "Previous",
          disabled: index === 0,
        }}
        next={{
          label: index < pages.length - 1 ? pages[index + 1].title : "Next",
          disabled: index === pages.length - 1,
        }}
        onPrev={() => setIndex((value) => Math.max(0, value - 1))}
        onNext={() => setIndex((value) => Math.min(pages.length - 1, value + 1))}
      />
    </div>
  )
}

export { PrevNextExample }
