import { Artifact } from "@/components/ui/artifact"
import { CodeBlock } from "@/components/ui/code-block"

function CodeArtifact({
  filename,
  language,
  code,
  version,
  className,
}: {
  filename: string
  language?: string
  code: string
  version?: string
  className?: string
}) {
  return (
    <Artifact title={filename} version={version} className={className}>
      <CodeBlock code={code} language={language} showLineNumbers={false} className="shadow-none" />
    </Artifact>
  )
}

export { CodeArtifact }
