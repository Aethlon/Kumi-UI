import { WatchlistPanel } from "@kumi/ui/watchlist-panel"

export function WatchlistPanelExample() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <WatchlistPanel />
      <WatchlistPanel
        title="Database watchlist"
        items={[
          { id: "conns", label: "open connections", value: "412", thresholdLabel: "ALERT ABOVE 600", status: "ok" },
          { id: "locks", label: "lock waits", value: "17", thresholdLabel: "ALERT ABOVE 5 / MIN", status: "breached", deltaLabel: "+9 / 1H" },
        ]}
      />
    </div>
  )
}

export default WatchlistPanelExample
