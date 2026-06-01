import { useRef, useState, useCallback, useEffect } from 'react'
import { Shape, DrawingState, Point } from '../types'
import { getDistance, snapToGrid as snapPoint } from '../utils/helpers'
import { drawShape, drawGrid, drawSelection } from '../utils/canvasRender'

export const useCanvasDrawing = (
  canvasRef: React.RefObject<HTMLCanvasElement>,
  drawingState: DrawingState,
  addShape: (shape: Omit<Shape, 'id' | 'timestamp'>) => void,
  updateShapes: (shapes: Shape[]) => void,
  selectShape: (id: string | null) => void,
  deleteShape: (id: string) => void
) => {
  const isDrawing = useRef(false)
  const startPoint = useRef<Point>({ x: 0, y: 0 })
  const previewShape = useRef<Shape | null>(null)
  const selectedShapeForMove = useRef<string | null>(null)
  const moveOffset = useRef<Point>({ x: 0, y: 0 })
  const isResizing = useRef(false)
  const resizeHandle = useRef<string | null>(null)
  const [cursorStyle, setCursorStyle] = useState('default')

  const canvas = canvasRef.current
  const ctx = canvas?.getContext('2d')

  // Snap point if grid snapping is enabled
  const snapPointIfNeeded = (point: Point): Point => {
    if (drawingState.snapToGrid) {
      return snapPoint(point, 20)
    }
    return point
  }

  // Get point relative to canvas
  const getCanvasPoint = (clientX: number, clientY: number): Point => {
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    const x = (clientX - rect.left - drawingState.panX) / drawingState.zoom
    const y = (clientY - rect.top - drawingState.panY) / drawingState.zoom
    return { x, y }
  }

  // Check if point is within shape bounds (for selection)
  const getShapeAtPoint = (point: Point): string | null => {
    for (let i = drawingState.shapes.length - 1; i >= 0; i--) {
      const shape = drawingState.shapes[i]
      if (isPointInShape(point, shape)) {
        return shape.id
      }
    }
    return null
  }

  // Check if point is inside a shape
  const isPointInShape = (point: Point, shape: Shape): boolean => {
    if (shape.type === 'freehand') {
      // Check distance from point to any point in the freehand path
      const tolerance = Math.max(shape.strokeWidth * 2, 5)
      for (const p of shape.points) {
        if (getDistance(point, p) <= tolerance) {
          return true
        }
      }
      return false
    }

    if (shape.points.length < 2) return false
    const [p1, p2] = [shape.points[0], shape.points[shape.points.length - 1]]
    const minX = Math.min(p1.x, p2.x)
    const maxX = Math.max(p1.x, p2.x)
    const minY = Math.min(p1.y, p2.y)
    const maxY = Math.max(p1.y, p2.y)

    const tolerance = Math.max(shape.strokeWidth, 3)

    if (shape.type === 'text') {
      return (
        point.x >= minX &&
        point.x <= maxX &&
        point.y >= minY &&
        point.y <= maxY
      )
    }

    if (shape.type === 'rectangle' || shape.type === 'circle') {
      if (shape.filled) {
        return (
          point.x >= minX - tolerance &&
          point.x <= maxX + tolerance &&
          point.y >= minY - tolerance &&
          point.y <= maxY + tolerance
        )
      }
      // Only check stroke
      const isNearHorizontal =
        (Math.abs(point.y - minY) <= tolerance ||
          Math.abs(point.y - maxY) <= tolerance) &&
        point.x >= minX - tolerance &&
        point.x <= maxX + tolerance
      const isNearVertical =
        (Math.abs(point.x - minX) <= tolerance ||
          Math.abs(point.x - maxX) <= tolerance) &&
        point.y >= minY - tolerance &&
        point.y <= maxY + tolerance
      return isNearHorizontal || isNearVertical
    }

    // For lines and arrows
    return isPointNearLine(point, p1, p2, tolerance)
  }

  // Check if point is near a line
  const isPointNearLine = (point: Point, p1: Point, p2: Point, tolerance: number): boolean => {
    const num =
      Math.abs((p2.y - p1.y) * point.x - (p2.x - p1.x) * point.y + p2.x * p1.y - p2.y * p1.x)
    const den = Math.sqrt((p2.y - p1.y) ** 2 + (p2.x - p1.x) ** 2)
    const dist = num / den
    return dist <= tolerance
  }

  // Get resize handle under cursor
  const getResizeHandle = (point: Point, shapeId: string): string | null => {
    const shape = drawingState.shapes.find((s) => s.id === shapeId)
    if (!shape || shape.type !== 'rectangle') return null

    if (shape.points.length < 2) return null
    const [p1, p2] = [shape.points[0], shape.points[shape.points.length - 1]]
    const minX = Math.min(p1.x, p2.x)
    const maxX = Math.max(p1.x, p2.x)
    const minY = Math.min(p1.y, p2.y)
    const maxY = Math.max(p1.y, p2.y)
    const handleSize = 8

    const handles = [
      { id: 'tl', x: minX, y: minY },
      { id: 'tr', x: maxX, y: minY },
      { id: 'bl', x: minX, y: maxY },
      { id: 'br', x: maxX, y: maxY },
    ]

    for (const handle of handles) {
      if (
        Math.abs(point.x - handle.x) <= handleSize &&
        Math.abs(point.y - handle.y) <= handleSize
      ) {
        return handle.id
      }
    }
    return null
  }

  // Render the canvas
  const renderCanvas = useCallback(() => {
    if (!canvas || !ctx) return

    // Clear canvas
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Apply transformations
    ctx.save()
    ctx.translate(drawingState.panX, drawingState.panY)
    ctx.scale(drawingState.zoom, drawingState.zoom)

    // Draw grid if enabled
    if (drawingState.gridEnabled) {
      drawGrid(ctx, canvas, drawingState)
    }

    // Draw all shapes
    for (const shape of drawingState.shapes) {
      drawShape(ctx, shape)
    }

    // Draw preview shape while drawing
    if (previewShape.current) {
      drawShape(ctx, previewShape.current)
    }

    // Draw selection if a shape is selected
    if (drawingState.selectedShapeId) {
      const selectedShape = drawingState.shapes.find(
        (s) => s.id === drawingState.selectedShapeId
      )
      if (selectedShape) {
        drawSelection(ctx, selectedShape)
      }
    }

    ctx.restore()
  }, [canvas, ctx, drawingState])

  // Handle mouse down
  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!canvas) return

      const point = getCanvasPoint(e.clientX, e.clientY)
      const snappedPoint = snapPointIfNeeded(point)

      if (drawingState.activeTool === 'select') {
        const shapeId = getShapeAtPoint(point)
        if (shapeId) {
          selectShape(shapeId)
          const handle = getResizeHandle(point, shapeId)
          if (handle) {
            isResizing.current = true
            resizeHandle.current = handle
          } else {
            selectedShapeForMove.current = shapeId
            moveOffset.current = {
              x: point.x - snappedPoint.x,
              y: point.y - snappedPoint.y,
            }
          }
        } else {
          selectShape(null)
        }
      } else if (drawingState.activeTool === 'eraser') {
        const shapeId = getShapeAtPoint(point)
        if (shapeId) {
          deleteShape(shapeId)
        }
      } else if (drawingState.activeTool === 'text') {
        const text = prompt('Enter text:')
        if (text) {
          addShape({
            type: 'text',
            points: [snappedPoint],
            strokeColor: drawingState.strokeColor,
            fillColor: drawingState.fillColor,
            strokeWidth: drawingState.strokeWidth,
            filled: false,
            opacity: drawingState.opacity,
            text,
            fontSize: drawingState.fontSizeText,
            fontColor: drawingState.strokeColor,
          })
        }
      } else {
        isDrawing.current = true
        startPoint.current = snappedPoint
        previewShape.current = {
          id: 'preview',
          type: (drawingState.activeTool === 'pen' ? 'freehand' : drawingState.activeTool) as any,
          points: [snappedPoint],
          strokeColor: drawingState.strokeColor,
          fillColor: drawingState.fillColor,
          strokeWidth: drawingState.strokeWidth,
          filled: drawingState.fillEnabled,
          opacity: drawingState.opacity,
          timestamp: Date.now(),
        }
      }
    },
    [drawingState, canvas, addShape, selectShape, deleteShape]
  )

  // Handle mouse move
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!canvas) return

      const point = getCanvasPoint(e.clientX, e.clientY)
      const snappedPoint = snapPointIfNeeded(point)

      if (drawingState.activeTool === 'select') {
        if (selectedShapeForMove.current && !isResizing.current) {
          // Move shape
          const newShapes = drawingState.shapes.map((s) => {
            if (s.id === selectedShapeForMove.current) {
              return {
                ...s,
                points: s.points.map((p) => ({
                  x: p.x + (snappedPoint.x - startPoint.current.x),
                  y: p.y + (snappedPoint.y - startPoint.current.y),
                })),
              }
            }
            return s
          })
          updateShapes(newShapes)
          startPoint.current = snappedPoint
        } else if (isResizing.current && drawingState.selectedShapeId) {
          // Resize shape
          const shape = drawingState.shapes.find((s) => s.id === drawingState.selectedShapeId)
          if (shape && shape.type === 'rectangle') {
            const p1 = shape.points[0]
            let p2 = shape.points[1]
            if (resizeHandle.current === 'br') {
              p2 = snappedPoint
            } else if (resizeHandle.current === 'bl') {
              p2 = { x: snappedPoint.x, y: p2.y }
            } else if (resizeHandle.current === 'tr') {
              p2 = { x: p2.x, y: snappedPoint.y }
            } else if (resizeHandle.current === 'tl') {
              // For top-left, we need to adjust both
              p2 = { x: p1.x, y: p1.y }
              shape.points[0] = snappedPoint
            }
            const newShapes = drawingState.shapes.map((s) =>
              s.id === shape.id ? { ...s, points: [shape.points[0], p2] } : s
            )
            updateShapes(newShapes)
          }
        } else {
          // Check cursor
          const shapeId = getShapeAtPoint(point)
          if (shapeId) {
            const handle = getResizeHandle(point, shapeId)
            if (handle) {
              if (handle === 'tl' || handle === 'br') {
                setCursorStyle('nwse-resize')
              } else {
                setCursorStyle('nesw-resize')
              }
            } else {
              setCursorStyle('move')
            }
          } else {
            setCursorStyle('default')
          }
        }
      } else if (
        drawingState.activeTool === 'pen' &&
        isDrawing.current &&
        previewShape.current
      ) {
        previewShape.current.points.push(snappedPoint)
      } else if (isDrawing.current && previewShape.current) {
        previewShape.current.points = [startPoint.current, snappedPoint]
      }

      renderCanvas()
    },
    [drawingState, canvas, updateShapes, renderCanvas]
  )

  // Handle mouse up
  const handleMouseUp = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (isDrawing.current && previewShape.current) {
        if (previewShape.current.points.length > 1) {
          addShape({
            type: previewShape.current.type,
            points: previewShape.current.points,
            strokeColor: previewShape.current.strokeColor,
            fillColor: previewShape.current.fillColor,
            strokeWidth: previewShape.current.strokeWidth,
            filled: previewShape.current.filled,
            opacity: previewShape.current.opacity,
          })
        }
      }
      isDrawing.current = false
      selectedShapeForMove.current = null
      isResizing.current = false
      resizeHandle.current = null
      previewShape.current = null
      renderCanvas()
    },
    [addShape, renderCanvas]
  )

  // Handle wheel for zoom
  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLCanvasElement>) => {
      e.preventDefault()
      // Zoom functionality would be handled by parent component
    },
    []
  )

  // Initial render effect
  useEffect(() => {
    renderCanvas()
  }, [renderCanvas])

  return {
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleWheel,
    cursorStyle,
  }
}
