import { Avatar, AvatarFallback } from "../avatar/avatar"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../card/card"
import { Progress } from "../progress/progress"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function AgentCard({
  name,
  role,
  status = "idle",
  task,
  progress,
  meta,
  className,
}: {
  name: string
  role?: string
  status?: Status
  task?: string
  progress?: number
  meta?: string
  className?: string
}) {
  return (
    <Card
      data-slot="agent-card"
      data-status={status}
      data-progress={progress}
      size="sm"
      className={cn(
        "s02-pop-in w-full max-w-sm",
        "data-[status=running]:[&_[data-slot=progress-indicator]]:bg-rx-sky",
        "data-[status=complete]:[&_[data-slot=progress-indicator]]:bg-rx-emerald",
        "data-[status=error]:[&_[data-slot=progress-indicator]]:bg-rx-rose",
        "data-[status=paused]:[&_[data-slot=progress-indicator]]:bg-rx-amber",
        "data-[status=offline]:[&_[data-slot=progress-indicator]]:bg-muted-foreground",
        className,
      )}
    >
      <CardHeader>
        <div className="flex items-center gap-3">
          <Avatar size="lg">
            <AvatarFallback className="font-dotmatrix text-xs">{initials(name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <CardTitle className="truncate">{name}</CardTitle>
            {role ? <CardDescription className="truncate text-xs">{role}</CardDescription> : null}
          </div>
          <span
            key={status}
            data-slot="agent-card-status"
            data-status={status}
            className="s02-check-pop shrink-0"
          >
            <StatusIndicator status={status} />
          </span>
        </div>
      </CardHeader>

      {task || progress !== undefined ? (
        <CardContent className="flex flex-col gap-2">
          {task ? (
            <p key={task} className="s02-pop-in text-sm font-normal text-muted-foreground">
              {task}
            </p>
          ) : null}
          {progress !== undefined ? (
            <Progress
              value={progress}
              aria-label={`${name} task progress`}
              className="[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]"
            />
          ) : null}
        </CardContent>
      ) : null}

      {meta ? (
        <CardFooter>
          <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">{meta}</p>
        </CardFooter>
      ) : null}
    </Card>
  )
}

export { AgentCard }
