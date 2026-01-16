export default function StockBadge({ quantity }) {
  let text = "In Stock"
  let classes = "bg-green-100 text-green-700"

  if (quantity === 0) {
    text = "Out of Stock"
    classes = "bg-red-100 text-red-700"
  } else if (quantity <= 10) {
    text = "Low Stock"
    classes = "bg-yellow-100 text-yellow-700"
  }

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${classes}`}
    >
      {text}
    </span>
  )
}
