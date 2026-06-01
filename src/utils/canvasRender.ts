import { Shape, DrawingState, Point } from '../types'
import { smoothLine, getBoundingBox } from './helpers'

/**
 * Draw a shape on the canvas
 */
export const drawShape = (ctx: CanvasRenderingContext2D, shape: Shape) => {
  ctx.globalAlpha = shape.opacity
  ctx.strokeStyle = shape.strokeColor
  ctx.fillStyle = shape.fillColor
  ctx.lineWidth = shape.strokeWidth
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  if (shape.type === 'freehand') {
    drawFreehand(ctx, shape)
  } else if (shape.type === 'line') {
    drawLine(ctx, shape)
  } else if (shape.type === 'rectangle') {
    drawRectangle(ctx, shape)
  } else if (shape.type === 'circle') {
    drawCircle(ctx, shape)
  } else if (shape.type === 'arrow') {
    drawArrow(ctx, shape)
  } else if (shape.type === 'text') {
    drawText(ctx, shape)
  }

  ctx.globalAlpha = 1
}

/**
 * Draw freehand path
 */
const drawFreehand = (ctx: CanvasRenderingContext2D, shape: Shape) => {
  if (shape.points.length < 2) return

  const smoothedPoints = smoothLine(shape.points)

  ctx.beginPath()
  ctx.moveTo(smoothedPoints[0].x, smoothedPoints[0].y)

  for (let i = 1; i < smoothedPoints.length; i++) {
    ctx.lineTo(smoothedPoints[i].x, smoothedPoints[i].y)
  }

  ctx.stroke()
}

/**
 * Draw line
 */
const drawLine = (ctx: CanvasRenderingContext2D, shape: Shape) => {
  if (shape.points.length < 2) return

  const [start, end] = [shape.points[0], shape.points[shape.points.length - 1]]

  ctx.beginPath()
  ctx.moveTo(start.x, start.y)
  ctx.lineTo(end.x, end.y)
  ctx.stroke()
}

/**
 * Draw rectangle
 */
const drawRectangle = (ctx: CanvasRenderingContext2D, shape: Shape) => {
  if (shape.points.length < 2) return

  const [p1, p2] = [shape.points[0], shape.points[shape.points.length - 1]]
  const x = Math.min(p1.x, p2.x)
  const y = Math.min(p1.y, p2.y)
  const width = Math.abs(p2.x - p1.x)
  const height = Math.abs(p2.y - p1.y)

  if (shape.filled) {
    ctx.fillRect(x, y, width, height)
  }
  ctx.strokeRect(x, y, width, height)
}

/**
 * Draw circle
 */
const drawCircle = (ctx: CanvasRenderingContext2D, shape: Shape) => {
  if (shape.points.length < 2) return

  const [p1, p2] = [shape.points[0], shape.points[shape.points.length - 1]]
  const centerX = (p1.x + p2.x) / 2
  const centerY = (p1.y + p2.y) / 2
  const radiusX = Math.abs(p2.x - p1.x) / 2
  const radiusY = Math.abs(p2.y - p1.y) / 2
  const radius = Math.max(radiusX, radiusY)

  ctx.beginPath()
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)

  if (shape.filled) {
    ctx.fill()
  }
  ctx.stroke()
}

/**
 * Draw arrow
 */
const drawArrow = (ctx: CanvasRenderingContext2D, shape: Shape) => {
  if (shape.points.length < 2) return

  const [start, end] = [shape.points[0], shape.points[shape.points.length - 1]]
  const headlen = 15
  const angle = Math.atan2(end.y - start.y, end.x - start.x)

  // Draw line
  ctx.beginPath()
  ctx.moveTo(start.x, start.y)
  ctx.lineTo(end.x, end.y)
  ctx.stroke()

  // Draw arrowhead
  ctx.beginPath()
  ctx.moveTo(end.x, end.y)
  ctx.lineTo(end.x - headlen * Math.cos(angle - Math.PI / 6), end.y - headlen * Math.sin(angle - Math.PI / 6))
  ctx.lineTo(end.x - headlen * Math.cos(angle + Math.PI / 6), end.y - headlen * Math.sin(angle + Math.PI / 6))
  ctx.closePath()
  ctx.fill()
}

/**
 * Draw text
 */
const drawText = (ctx: CanvasRenderingContext2D, shape: Shape) => {
  if (!shape.text) return

  const fontSize = shape.fontSize || 16
  ctx.font = `${fontSize}px Arial, sans-serif`
  ctx.fillStyle = shape.fontColor || shape.strokeColor
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'

  const [point] = shape.points
  ctx.fillText(shape.text, point.x, point.y)
}

/**
 * Draw grid lines
 */
export const drawGrid = (
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  drawingState: DrawingState
) => {
  const gridSize = 20
  ctx.strokeStyle = 'rgba(200, 200, 200, 0.2)'
  ctx.lineWidth = 0.5

  const startX = Math.floor(-drawingState.panX / drawingState.zoom / gridSize) * gridSize
  const startY = Math.floor(-drawingState.panY / drawingState.zoom / gridSize) * gridSize
  const endX = startX + (canvas.width / drawingState.zoom) + gridSize * 2
  const endY = startY + (canvas.height / drawingState.zoom) + gridSize * 2

  // Draw vertical lines
  for (let x = startX; x < endX; x += gridSize) {
    ctx.beginPath()
    ctx.moveTo(x, startY)
    ctx.lineTo(x, endY)
    ctx.stroke()
  }

  // Draw horizontal lines
  for (let y = startY; y < endY; y += gridSize) {
    ctx.beginPath()
    ctx.moveTo(startX, y)
    ctx.lineTo(endX, y)
    ctx.stroke()
  }
}

/**
 * Draw selection box around selected shape
 */
export const drawSelection = (ctx: CanvasRenderingContext2D, shape: Shape) => {
  if (shape.points.length < 1) return

  const padding = 5

  if (shape.type === 'text') {
    const [point] = shape.points
    const fontSize = shape.fontSize || 16
    ctx.font = `${fontSize}px Arial, sans-serif`
    const metrics = ctx.measureText(shape.text || '')
    const x = point.x - padding
    const y = point.y - padding
    const width = metrics.width + padding * 2
    const height = fontSize + padding * 2

    ctx.strokeStyle = '#0066ff'
    ctx.lineWidth = 2
    ctx.strokeRect(x, y, width, height)

    drawResizeHandles(ctx, x, y, width, height)
  } else {
    const bbox = getBoundingBox(shape.points)
    const x = bbox.minX - padding
    const y = bbox.minY - padding
    const width = bbox.maxX - bbox.minX + padding * 2
    const height = bbox.maxY - bbox.minY + padding * 2

    ctx.strokeStyle = '#0066ff'
    ctx.lineWidth = 2
    ctx.strokeRect(x, y, width, height)

    drawResizeHandles(ctx, x, y, width, height)
  }
}

/**
 * Draw resize handles
 */
const drawResizeHandles = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number
) => {
  const handleSize = 8
  const handles = [
    { x: x, y: y },
    { x: x + width, y: y },
    { x: x, y: y + height },
    { x: x + width, y: y + height },
  ]

  ctx.fillStyle = '#0066ff'
  for (const handle of handles) {
    ctx.fillRect(handle.x - handleSize / 2, handle.y - handleSize / 2, handleSize, handleSize)
  }
}
