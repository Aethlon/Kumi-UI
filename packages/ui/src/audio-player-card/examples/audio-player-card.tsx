import { AudioPlayerCard } from "@kumi/ui/audio-player-card"

const TRACKS = [
  { id: "night-drive", title: "Night Drive", artist: "The North Loop", album: "Signals", duration: 214 },
  { id: "half-light", title: "Half Light", artist: "June Park", album: "Signals", duration: 187 },
  { id: "static-bloom", title: "Static Bloom", artist: "Fern & Co", album: "Greenhouse", duration: 243 },
]

export default function AudioPlayerCardDemo() {
  return (
    <div className="grid w-full max-w-md gap-5">
      <AudioPlayerCard tracks={TRACKS} defaultVolume={70} />
      <AudioPlayerCard
        tracks={[
          {
            id: "single",
            title: "Standalone Clip",
            artist: "Field Recording",
            duration: 96,
          },
        ]}
        disabled
        defaultQueueOpen
      />
    </div>
  )
}
