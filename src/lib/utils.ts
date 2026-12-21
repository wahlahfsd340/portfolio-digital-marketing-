export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

/** Build a smooth SVG path from a series of 0-100 values. */
export function seriesToPath(values: number[], width = 600, height = 220, padding = 10) {
  if (values.length === 0) return ''
  const stepX = (width - padding * 2) / (values.length - 1 || 1)
  const points = values.map((value, index) => ({
    x: padding + index * stepX,
    y: height - padding - (value / 100) * (height - padding * 2),
  }))
  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x.toFixed(2)} ${point.y.toFixed(2)}`
    const previous = points[index - 1]
    const midX = (previous.x + point.x) / 2
    return `${path} C ${midX.toFixed(2)} ${previous.y.toFixed(2)}, ${midX.toFixed(2)} ${point.y.toFixed(2)}, ${point.x.toFixed(2)} ${point.y.toFixed(2)}`
  }, '')
}

export function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}
