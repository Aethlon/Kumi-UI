import { Progress, ProgressLabel, ProgressValue } from "@kumi/ui/progress"
import { useDemoValues } from "@kumi/ui/playground"

type ProgressValues = { value: number }

export default function ProgressDemo() {
  const v = useDemoValues<ProgressValues>("progress")

  return (
    <div className="grid w-80 max-w-sm gap-6">
      <Progress value={v.value} className="w-full">
        <ProgressLabel className="font-normal">Indexing</ProgressLabel>
        <ProgressValue className="font-dotmatrix">
          {(_, value) => `${String(value ?? 0)}%`}
        </ProgressValue>
      </Progress>
      <Progress value={v.value} className="w-full" />
    </div>
  )
}
