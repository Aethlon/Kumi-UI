import { Rating } from "@kumi/ui/rating"

export default function RatingDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Rating defaultValue={4} />
      <Rating mode="thumbs" defaultValue={1} />
    </div>
  )
}
