import * as React from "react"

import { RatingHearts } from "@kumi/ui/rating-hearts"
import { Badge } from "@kumi/ui/badge"

export default function RatingHeartsDemo() {
  const [rating, setRating] = React.useState(3)
  return (
    <div className="grid w-full max-w-md gap-3">
      <RatingHearts label="How much did you love it" value={rating} onValueChange={setRating} allowClear />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {rating === 0 ? "unrated" : `${rating} / 5`}
        </Badge>
      </p>
      <RatingHearts label="Disabled" defaultValue={5} disabled />
    </div>
  )
}
