import { WordCloud, type WordCloudWord } from "@kumi/ui/word-cloud"

const words: WordCloudWord[] = [
  { text: "observability", weight: 96, hint: "top term in support tickets" },
  { text: "latency", weight: 74 },
  { text: "tracing", weight: 61 },
  { text: "alerts", weight: 48 },
  { text: "retries", weight: 35 },
  { text: "dashboards", weight: 29 },
  { text: "slo", weight: 22 },
  { text: "errors", weight: 17 },
  { text: "logs", weight: 12 },
  { text: "metrics", weight: 9 },
]

export default function WordCloudDemo() {
  return (
    <div className="w-full max-w-xl">
      <WordCloud words={words} defaultSelectedId="observability" />
    </div>
  )
}
