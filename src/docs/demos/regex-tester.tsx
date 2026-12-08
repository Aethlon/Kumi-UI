import { RegexTester } from "@/components/ui/regex-tester"

export default function RegexTesterDemo() {
  return (
    <RegexTester
      defaultPattern="\\bRUN_\\d+\\b"
      defaultText="Watch RUN_007 and RUN_013 before the 08:41 sync."
    />
  )
}
