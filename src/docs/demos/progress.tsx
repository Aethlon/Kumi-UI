import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

export default function ProgressDemo() {
  return (
    <div className="grid max-w-sm gap-6">
      <Progress value={62} className="w-full">
        <ProgressLabel className="font-normal">Indexing</ProgressLabel>
        <ProgressValue className="font-dotmatrix">
          {(_, value) => `${String(value ?? 0)}%`}
        </ProgressValue>
      </Progress>
      <Progress value={38} className="w-full" />
    </div>
  )
}
