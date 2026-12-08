import { useEffect, useRef, useState } from "react"

import { Button } from "@kumi/ui/button"
import { Label } from "@kumi/ui/label"
import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@kumi/ui/select"
import { useDemoValues } from "@kumi/ui/playground"

type SelectValues = { size: "sm" | "default"; disabled: boolean }

const SOURCES = ["Live feed", "Archive", "Manual entry"]

export default function SelectDemo() {
  const v = useDemoValues<SelectValues>("select")
  const [interval, setInterval] = useState("hourly")
  const [source, setSource] = useState<string | undefined>(undefined)
  const [loading, setLoading] = useState(false)
  const [sources, setSources] = useState<string[]>([])
  const timer = useRef<ReturnType<typeof setTimeout>>(null)

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  const loadSources = () => {
    setLoading(true)
    timer.current = setTimeout(() => {
      setSources(SOURCES)
      setLoading(false)
    }, 1200)
  }

  return (
    <div className="grid max-w-xs gap-4">
      <div className="grid gap-2">
        <Label className="font-normal">Poll interval</Label>
        <Select
          value={interval}
          disabled={v.disabled}
          onValueChange={(value) => setInterval(String(value))}
        >
          <SelectTrigger size={v.size} className="w-fit">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Poll rate</SelectLabel>
              <SelectItem value="realtime">Realtime</SelectItem>
              <SelectItem value="minute">Per minute</SelectItem>
              <SelectItem value="hourly">Hourly</SelectItem>
              <SelectItem value="daily">Daily</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {interval.toUpperCase()}
      </p>
      <div className="grid gap-2">
        <Label className="font-normal">Source</Label>
        <Select value={source} onValueChange={(value) => setSource(value ? String(value) : undefined)}>
          <SelectTrigger className="w-fit">
            <SelectValue placeholder="Select a source" />
          </SelectTrigger>
          <SelectContent loading={loading}>
            <SelectGroup>
              <SelectLabel>Sources</SelectLabel>
              {sources.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
              {!loading && sources.length === 0 ? (
                <SelectEmpty>No sources available.</SelectEmpty>
              ) : null}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Button type="button" variant="secondary" disabled={loading} onClick={loadSources}>
          {loading ? "Loading…" : sources.length ? "Reload sources" : "Load sources"}
        </Button>
      </div>
    </div>
  )
}
