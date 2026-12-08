import { TokenForecast } from "@/components/ui/token-forecast"

export default function TokenForecastDemo() {
  return (
    <TokenForecast
      history={[
        { label: "W41", value: 42_000 },
        { label: "W42", value: 47_500 },
        { label: "W43", value: 45_100 },
        { label: "W44", value: 53_800 },
        { label: "W45", value: 61_200 },
        { label: "W46", value: 58_900 },
        { label: "W47", value: 69_400 },
        { label: "W48", value: 74_600 },
      ]}
      forecast={[
        { label: "W49", low: 68_000, mid: 79_000, high: 92_000 },
        { label: "W50", low: 70_000, mid: 84_000, high: 101_000 },
        { label: "W51", low: 71_000, mid: 89_000, high: 112_000 },
        { label: "W52", low: 72_000, mid: 94_000, high: 124_000 },
      ]}
    />
  )
}
