import * as React from "react"

import { ScheduleView, type ScheduleViewDay } from "@kumi/ui/schedule-view"

const INITIAL: ScheduleViewDay[] = [
  {
    day: "Mon",
    date: "Jan 12",
    jobs: [
      { id: "report-mon", title: "nightly-report", time: "09:00", status: "done" },
      { id: "sync-mon", title: "warehouse-sync", time: "12:00", status: "done" },
    ],
  },
  {
    day: "Tue",
    date: "Jan 13",
    jobs: [{ id: "report-tue", title: "nightly-report", time: "09:00", status: "running" }],
  },
  {
    day: "Wed",
    date: "Jan 14",
    jobs: [{ id: "digest-wed", title: "email-digest", time: "09:15" }],
  },
  { day: "Thu", date: "Jan 15", jobs: [] },
  {
    day: "Fri",
    date: "Jan 16",
    jobs: [{ id: "backup-fri", title: "backup", time: "23:00", status: "scheduled" }],
  },
  { day: "Sat", date: "Jan 17", jobs: [] },
  {
    day: "Sun",
    date: "Jan 18",
    jobs: [{ id: "cleanup-sun", title: "cleanup", time: "02:00", status: "scheduled" }],
  },
]

const JOB_IDS = INITIAL.flatMap((day) => day.jobs.map((job) => job.id))

export default function ScheduleViewExample() {
  const [days, setDays] = React.useState<ScheduleViewDay[]>(INITIAL)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % JOB_IDS.length
      const activeId = JOB_IDS[stepRef.current]
      setDays(
        INITIAL.map((day) => ({
          ...day,
          jobs: day.jobs.map((job) => ({
            ...job,
            status: job.id === activeId ? ("running" as const) : job.status,
          })),
        })),
      )
    }, 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  const toggleJob = (jobId: string, dayIndex: number) => {
    setDays((prev) =>
      prev.map((day, index) =>
        index !== dayIndex
          ? day
          : {
              ...day,
              jobs: day.jobs.map((job) =>
                job.id === jobId
                  ? { ...job, status: job.status === "done" ? ("scheduled" as const) : ("done" as const) }
                  : job,
              ),
            },
      ),
    )
  }

  return (
    <div
      className="w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <ScheduleView
        weekLabel="WEEK 03"
        days={days}
        onJobClick={(job, dayIndex) => toggleJob(job.id, dayIndex)}
      />
    </div>
  )
}
