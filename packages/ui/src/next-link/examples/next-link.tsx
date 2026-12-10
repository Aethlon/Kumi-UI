import { NextLink } from "@kumi/ui/next-link"

export default function NextLinkExample() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <NextLink
        href="#/telemetry"
        meta="NEXT - ARTICLE 02"
        description="Streaming values from active relay channels."
      >
        Telemetry deep dive
      </NextLink>
      <NextLink variant="quiet" href="#/sessions" meta="NEXT - ARTICLE 03">
        Sessions and replay
      </NextLink>
    </div>
  )
}

export { NextLinkExample }
