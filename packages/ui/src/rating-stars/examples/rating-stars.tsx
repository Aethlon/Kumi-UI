import * as React from "react"

import { RatingStars } from "@kumi/ui/rating-stars"
import { Badge } from "@kumi/ui/badge"

export default function RatingStarsDemo() {
  const [rating, setRating] = React.useState(4)
  return (
    <div className="grid w-full max-w-md gap-3">
      <RatingStars label="Rate this run" value={rating} onValueChange={setRating} allowClear />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {rating === 0 ? "unrated" : `${rating} / 5`}
        </Badge>
      </p>
      <RatingStars label="Disabled" defaultValue={3} disabled />
    </div>
  )
}
