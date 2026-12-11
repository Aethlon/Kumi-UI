import { Artifact } from "../artifact/artifact"
import { CodeBlock } from "../code-block/code-block"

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
      <div
        key={`${filename}:${version ?? ""}:${code}`}
        className="s02-reveal min-w-0"
        style={{ animationDuration: "250ms" }}
      >
        <CodeBlock code={code} language={language} showLineNumbers={false} className="shadow-none" />
      </div>
    </Artifact>
  )
}

export { CodeArtifact }
