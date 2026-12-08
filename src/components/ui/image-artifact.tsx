import * as React from "react"

import { Artifact } from "@/components/ui/artifact"

function ImageArtifact({
  title,
  src,
  alt,
  caption,
  version,
  actions,
  className,
}: {
  title: string
  src: string
  alt: string
  caption?: string
  version?: string
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <Artifact title={title} version={version} actions={actions} className={className} footer={caption}>
      <img src={src} alt={alt} className="max-h-72 w-full rounded-xl object-cover" />
    </Artifact>
  )
}

export { ImageArtifact }
