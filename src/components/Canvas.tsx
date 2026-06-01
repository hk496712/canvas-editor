import React, { useRef, useEffect, useState, useCallback } from 'react'
import { DrawingState, Shape } from '../types'
import { useCanvasDrawing } from '../hooks/useCanvasDrawing'

interface CanvasProps {
  drawingState: DrawingState
  addShape: (shape: Omit<Shape, 'id' | 'timestamp'>) => void
  updateShapes: (shapes: Shape[]) => void
  selectShape: (id: string | null) => void
  deleteShape: (id: string) => void
  setCursorPos: (pos: { x: number; y: number }) => void
  setPanX: (x: number) => void
  setPanY: (y: number) => void
  setZoom: (zoom: number) => void
}

const Canvas: React.FC<CanvasProps> = ({
  drawingState,
  addShape,
  updateShapes,
  selectShape,
  deleteShape,
  setCursorPos,
  setPanX,
  setPanY,
  setZoom,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isSpacePressed, setIsSpacePressed] = useState(false)
  const panStartRef = useRef({ x: 0, y: 0 })

  const { handleMouseDown, handleMouseMove, handleMouseUp, handleWheel, cursorStyle } =
    useCanvasDrawing(
      canvasRef,
      drawingState,
      addShape,
      updateShapes,
      selectShape,
      deleteShape
    )

  // Set canvas size
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !containerRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    canvas.width = rect.width
    canvas.height = rect.height
  }, [])

  // Handle keyboard for pan
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        setIsSpacePressed(true)
        e.preventDefault()
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        setIsSpacePressed(false)
        e.preventDefault()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  // Handle mouse down for panning
  const handleCanvasMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (isSpacePressed) {
        panStartRef.current = { x: e.clientX, y: e.clientY }
      } else {
        setCursorPos({ x: e.clientX, y: e.clientY })
        handleMouseDown(e)
      }
    },
    [isSpacePressed, setCursorPos, handleMouseDown]
  )

  // Handle mouse move for panning and drawing
  const handleCanvasMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (isSpacePressed) {
        const dx = e.clientX - panStartRef.current.x
        const dy = e.clientY - panStartRef.current.y
        setPanX(drawingState.panX + dx)
        setPanY(drawingState.panY + dy)
        panStartRef.current = { x: e.clientX, y: e.clientY }
      } else {
        setCursorPos({ x: e.clientX, y: e.clientY })
        handleMouseMove(e)
      }
    },
    [isSpacePressed, drawingState.panX, drawingState.panY, setPanX, setPanY, setCursorPos, handleMouseMove]
  )

  // Handle mouse up
  const handleCanvasMouseUp = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      handleMouseUp(e)
    },
    [handleMouseUp]
  )

  // Handle wheel for zoom
  const handleCanvasWheel = useCallback(
    (e: React.WheelEvent<HTMLCanvasElement>) => {
      e.preventDefault()
      const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1
      const newZoom = Math.max(0.1, Math.min(5, drawingState.zoom * zoomFactor))
      setZoom(newZoom)
    },
    [drawingState.zoom, setZoom]
  )

  return (
    <div
      ref={containerRef}
      className="w-full h-full overflow-hidden relative bg-white dark:bg-dark-800"
    >
      <canvas
        ref={canvasRef}
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleCanvasMouseMove}
        onMouseUp={handleCanvasMouseUp}
        onMouseLeave={handleCanvasMouseUp}
        onWheel={handleCanvasWheel}
        style={{
          cursor: isSpacePressed ? 'grab' : cursorStyle,
          display: 'block',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
        className="transition-smooth"
      />
    </div>
  )
}

export default Canvas
