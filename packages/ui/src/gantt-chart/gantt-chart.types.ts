/* Public contract for gantt-chart. Dates are ISO strings ("2026-11-16");
   day indexes are numbers relative to the timeline start. The component is
   the source of truth; this module re-exports the props and data types so
   docs and consumers import them without reaching into the implementation. */
export type {
  GanttChartProps,
  GanttRange,
  GanttTask,
  GanttTaskStatus,
} from "./gantt-chart"
