import { ToolActivity } from "@/components/ui/tool-activity"

export default function ToolActivityDemo() {
  return (
    <ToolActivity
      days={[
        "Mon 24",
        "Tue 25",
        "Wed 26",
        "Thu 27",
        "Fri 28",
        "Sat 29",
        "Sun 30",
        "Mon 1",
        "Tue 2",
        "Wed 3",
        "Thu 4",
        "Fri 5",
        "Sat 6",
        "Sun 7",
      ]}
      tools={[
        {
          name: "web_search",
          color: "brand",
          calls: [3, 5, 2, 6, 4, 1, 0, 5, 7, 4, 6, 3, 2, 5],
        },
        {
          name: "read_file",
          color: "sky",
          calls: [4, 3, 6, 2, 5, 0, 1, 4, 3, 6, 5, 4, 3, 6],
        },
        {
          name: "shell",
          color: "violet",
          calls: [1, 2, 4, 3, 6, 2, 2, 3, 5, 4, 7, 5, 4, 6],
        },
        {
          name: "browser",
          color: "amber",
          calls: [0, 1, 2, 1, 3, 0, 0, 2, 1, 3, 2, 1, 0, 2],
        },
      ]}
    />
  )
}
