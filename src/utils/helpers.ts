import { Point } from '../types'

/**
 * Generate a unique ID
 */
export const generateId = (): string => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Calculate distance between two points
 */
export const getDistance = (p1: Point, p2: Point): number => {
  const dx = p1.x - p2.x
  const dy = p1.y - p2.y
  return Math.sqrt(dx * dx + dy * dy)
}

/**
 * Snap a point to grid
 */
export const snapToGrid = (point: Point, gridSize: number): Point => {
  return {
    x: Math.round(point.x / gridSize) * gridSize,
    y: Math.round(point.y / gridSize) * gridSize,
  }
}

/**
 * Clamp a value between min and max
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.max(min, Math.min(max, value))
}

/**
 * Get bounding box for a set of points
 */
export const getBoundingBox = (points: Point[]) => {
  if (points.length === 0) return { minX: 0, minY: 0, maxX: 0, maxY: 0 }

  let minX = points[0].x
  let minY = points[0].y
  let maxX = points[0].x
  let maxY = points[0].y

  for (const point of points) {
    minX = Math.min(minX, point.x)
    minY = Math.min(minY, point.y)
    maxX = Math.max(maxX, point.x)
    maxY = Math.max(maxY, point.y)
  }

  return { minX, minY, maxX, maxY }
}

/**
 * Smooth line using Catmull-Rom spline
 */
export const smoothLine = (points: Point[]): Point[] => {
  if (points.length < 3) return points

  const smoothed: Point[] = []
  const tension = 0.3

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = i > 0 ? points[i - 1] : points[0]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = i + 2 < points.length ? points[i + 2] : points[points.length - 1]

    for (let t = 0; t < 1; t += 0.1) {
      const t2 = t * t
      const t3 = t2 * t

      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3)

      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3)

      smoothed.push({ x, y })
    }
  }
  smoothed.push(points[points.length - 1])
  return smoothed
}

/**
 * Download a canvas as image
 */
export const downloadCanvas = (
  canvas: HTMLCanvasElement,
  filename: string,
  format: 'png' | 'jpeg' | 'webp' = 'png'
) => {
  const link = document.createElement('a')
  link.href = canvas.toDataURL(`image/${format}`)
  link.download = `${filename}.${format}`
  link.click()
}

/**
 * Copy to clipboard
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    console.error('Failed to copy:', err)
    return false
  }
}
