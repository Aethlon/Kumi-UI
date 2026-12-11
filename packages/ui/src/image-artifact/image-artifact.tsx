import * as React from "react"

import { Artifact } from "../artifact/artifact"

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
      <div key={src} className="s02-overlay-in overflow-hidden rounded-xl motion-reduce:animate-none">
        <img
          src={src}
          alt={alt}
          className="max-h-72 w-full rounded-xl object-cover transition-opacity duration-200 ease-[var(--ease-snappy)]"
        />
      </div>
    </Artifact>
  )
}

export { ImageArtifact }
