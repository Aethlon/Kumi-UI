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
  { day: "Wed", date: "Jan 14", jobs: [{ id: "digest-wed", title: "email-digest", time: "09:15" }] },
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

export default function ScheduleViewExample() {
  const [days, setDays] = React.useState<ScheduleViewDay[]>(INITIAL)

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
    <ScheduleView
      weekLabel="WEEK 03"
      days={days}
      onJobClick={(job, dayIndex) => toggleJob(job.id, dayIndex)}
    />
  )
}
