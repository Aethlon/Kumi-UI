import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PostcodeInput, type PostcodeCountry } from "@kumi/ui/postcode-input"

const COUNTRIES: PostcodeCountry[] = ["US", "UK", "IN"]

export default function PostcodeInputExample() {
  const [country, setCountry] = React.useState<PostcodeCountry>("US")
  const [value, setValue] = React.useState("")
  const [second, setSecond] = React.useState("")

  return (
    <div className="grid w-full max-w-sm gap-4">
      <PostcodeInput
        label={country === "US" ? "ZIP code" : country === "UK" ? "Postcode" : "PIN code"}
        country={country}
        value={value}
        onValueChange={setValue}
      />
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Postcode pattern">
        {COUNTRIES.map((code) => (
          <Button
            key={code}
            type="button"
            variant={code === country ? "default" : "secondary"}
            size="sm"
            aria-pressed={code === country}
            onClick={() => {
              setCountry(code)
              setValue("")
            }}
          >
            {code}
          </Button>
        ))}
      </div>
      <PostcodeInput label="Backup postcode" country="UK" value={second} onValueChange={setSecond} />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PATTERN / {country} · VALUE / {(value || "—").toUpperCase()}
      </p>
    </div>
  )
}
