import { useState } from "react"
import { Cube, Moon, Sun } from "@phosphor-icons/react"
import { CartesianGrid, Line, LineChart, XAxis } from "recharts"

import type { ChartConfig } from "@/components/ui/chart"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import { SearchIcon } from "@/lib/icons"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineIcon,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline"
import { useTheme } from "@/lib/theme"
import { cn } from "@/lib/utils"

import { AppSidebar } from "@/showcase/AppSidebar"

/*
 * WorkShell — full application shell demo: sidebar + header + stats,
 * a live throughput chart and an agentic timeline. One iridescent
 * accent (the LIVE series + live states). Everything else monochrome.
 */

const throughputData = [
  { t: "08:00", standard: 2100, live: 1420 },
  { t: "08:01", standard: 2350, live: 1610 },
  { t: "08:02", standard: 2280, live: 1740 },
  { t: "08:03", standard: 2640, live: 1900 },
  { t: "08:04", standard: 2580, live: 2140 },
  { t: "08:05", standard: 2890, live: 2310 },
  { t: "08:06", standard: 3010, live: 2470 },
  { t: "08:07", standard: 2950, live: 2620 },
  { t: "08:08", standard: 3240, live: 2880 },
  { t: "08:09", standard: 3180, live: 3010 },
  { t: "08:10", standard: 3460, live: 3190 },
  { t: "08:11", standard: 3590, live: 3380 },
  { t: "08:12", standard: 3720, live: 3560 },
  { t: "08:13", standard: 3680, live: 3740 },
  { t: "08:14", standard: 3890, live: 3920 },
  { t: "08:15", standard: 4096, live: 4180 },
]

const throughputConfig = {
  standard: { label: "Standard", color: "var(--chart-1)" },
  live: { label: "Live", color: "var(--chart-2)" },
} satisfies ChartConfig

function ThroughputChart({
  className,
  showLegend = false,
}: {
  className?: string
  showLegend?: boolean
}) {
  return (
    <ChartContainer
      config={throughputConfig}
      className={cn("h-full w-full", className)}
    >
      <LineChart
        data={throughputData}
        accessibilityLayer
        margin={{ left: 12, right: 12 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="t"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={24}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Line
          dataKey="standard"
          type="monotone"
          stroke="var(--color-standard)"
          strokeWidth={1.5}
          dot={false}
          activeDot={false}
        />
        <Line
          dataKey="live"
          type="monotone"
          stroke="var(--color-live)"
          strokeWidth={2}
          dot={false}
          activeDot={false}
        />
        {showLegend ? <ChartLegend content={<ChartLegendContent />} /> : null}
      </LineChart>
    </ChartContainer>
  )
}

function ShellThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? <Moon weight="light" /> : <Sun weight="light" />}
    </Button>
  )
}

function ShellHeader() {
  const [commandOpen, setCommandOpen] = useState(false)
  return (
    <>
      <header className="flex items-center gap-2 px-3 py-2.5">
        <SidebarTrigger />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Agent ops</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Runs</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Live</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="ml-auto flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCommandOpen(true)}
            className="hidden w-56 justify-between text-muted-foreground sm:flex"
          >
            <span className="flex items-center gap-2">
              <SearchIcon />
              Search agents
            </span>
            <Kbd>⌘K</Kbd>
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="sm:hidden"
            onClick={() => setCommandOpen(true)}
            aria-label="Open command palette"
          >
            <SearchIcon />
          </Button>
          <ShellThemeToggle />
        </div>
      </header>
      <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
        <Command>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Actions">
              <CommandItem onSelect={() => setCommandOpen(false)}>
                Run agent
                <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
                  #RUN-2048
                </span>
              </CommandItem>
              <CommandItem onSelect={() => setCommandOpen(false)}>
                Deploy playbook
                <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
                  #PB-09
                </span>
              </CommandItem>
              <CommandItem onSelect={() => setCommandOpen(false)}>
                Open vector store
                <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
                  128 CHUNKS
                </span>
              </CommandItem>
              <CommandItem onSelect={() => setCommandOpen(false)}>
                Purge telemetry
                <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">
                  #PRG-03
                </span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

const shellStats = [
  { label: "Active agents", value: "128", live: false },
  { label: "Runs today", value: "4,096", live: false },
  { label: "Avg latency", value: "84MS", live: false },
  { label: "Uplink", value: "LIVE", live: true },
]

function WorkShell() {
  return (
    <div className="relative h-[560px] overflow-hidden rounded-2xl bg-background shadow-[var(--shadow-modal)]">
      <SidebarProvider defaultOpen className="h-full min-h-full">
        <AppSidebar className="absolute inset-y-0 h-full" />
        <SidebarInset className="overflow-y-auto">
          <ShellHeader />
          <main className="grid gap-4 p-4">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {shellStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-card p-3.5 shadow-[var(--shadow-card)]"
                >
                  <p className="text-micro">{stat.label}</p>
                  <p
                    className={cn(
                      "mt-2 font-dotmatrix text-2xl text-foreground",
                      stat.live && "text-brand"
                    )}
                  >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
              <section className="rounded-xl bg-card p-4 shadow-[var(--shadow-card)]">
                <div className="mb-4 flex items-baseline justify-between gap-3">
                  <p className="text-micro">Throughput / last 15 min</p>
                  <span className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-brand" />
                    08:15 UTC
                  </span>
                </div>
                <ThroughputChart className="h-44 w-full" />
              </section>
              <section className="rounded-xl bg-card p-4 shadow-[var(--shadow-card)]">
                <div className="mb-4 flex items-baseline justify-between gap-3">
                  <p className="text-micro">Agent timeline</p>
                  <span className="font-dotmatrix text-xs text-muted-foreground">
                    #2048
                  </span>
                </div>
                <Timeline>
                  <TimelineItem>
                    <TimelineMarker data-complete />
                    <TimelineContent>
                      <div className="flex items-baseline justify-between gap-3">
                        <TimelineTime>08:41:32</TimelineTime>
                        <span className="font-dotmatrix text-xs text-muted-foreground">
                          0.8S
                        </span>
                      </div>
                      <TimelineTitle>Dispatch</TimelineTitle>
                      <TimelineDescription>
                        Playbook PB-09 compiled from the vector store.
                      </TimelineDescription>
                    </TimelineContent>
                  </TimelineItem>
                  <TimelineItem>
                    <TimelineMarker data-running />
                    <TimelineContent>
                      <div className="flex items-baseline justify-between gap-3">
                        <TimelineTime>08:41:40</TimelineTime>
                        <span className="font-dotmatrix text-xs text-muted-foreground">
                          1.2S
                        </span>
                      </div>
                      <TimelineTitle className="text-brand">
                        Vector search
                      </TimelineTitle>
                      <TimelineDescription>
                        128 chunks retrieved, relevance scoring.
                      </TimelineDescription>
                    </TimelineContent>
                  </TimelineItem>
                  <TimelineItem>
                    <TimelineIcon>
                      <Cube size={16} weight="light" />
                    </TimelineIcon>
                    <TimelineContent>
                      <div className="flex items-baseline justify-between gap-3">
                        <TimelineTime>08:41:43</TimelineTime>
                        <span className="font-dotmatrix text-xs text-muted-foreground">
                          0.4S
                        </span>
                      </div>
                      <TimelineTitle>Tool call</TimelineTitle>
                      <TimelineDescription>
                        fetch_telemetry on RELAY-0420.
                      </TimelineDescription>
                    </TimelineContent>
                  </TimelineItem>
                  <TimelineItem>
                    <TimelineMarker data-complete />
                    <TimelineContent>
                      <div className="flex items-baseline justify-between gap-3">
                        <TimelineTime>08:41:45</TimelineTime>
                        <span className="font-dotmatrix text-xs text-muted-foreground">
                          0.3S
                        </span>
                      </div>
                      <TimelineTitle>Policy check</TimelineTitle>
                      <TimelineDescription>
                        RBAC granted, trace #9F2 open.
                      </TimelineDescription>
                    </TimelineContent>
                  </TimelineItem>
                  <TimelineItem>
                    <TimelineMarker />
                    <TimelineContent>
                      <div className="flex items-baseline justify-between gap-3">
                        <TimelineTime>08:41:48</TimelineTime>
                        <span className="font-dotmatrix text-xs text-muted-foreground">
                          0.9S
                        </span>
                      </div>
                      <TimelineTitle>Response</TimelineTitle>
                      <TimelineDescription>
                        Streaming findings to the operator console.
                      </TimelineDescription>
                    </TimelineContent>
                  </TimelineItem>
                </Timeline>
              </section>
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

export { WorkShell, ThroughputChart }
