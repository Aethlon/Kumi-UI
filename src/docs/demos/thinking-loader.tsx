import { ThinkingLoader } from "@/components/ui/thinking-loader"

export default function ThinkingLoaderDemo() {
  return (
    <div className="flex flex-wrap items-start gap-3">
      <ThinkingLoader
        phases={[
          "Reading the prompt",
          "Planning the approach",
          "Checking the sources",
          "Drafting the reply",
        ]}
      />
      <ThinkingLoader phases={["Compiling context"]} showElapsed={false} />
    </div>
  )
}
