import { useState, useCallback } from 'react'
import { Shape } from '../types'
import { generateId } from '../utils/helpers'

export interface HistoryState {
  shapes: Shape[]
  selectedShapeId: string | null
}

const MAX_HISTORY = 100

export const useDrawingHistory = () => {
  const [history, setHistory] = useState<HistoryState[]>([
    { shapes: [], selectedShapeId: null },
  ])
  const [historyIndex, setHistoryIndex] = useState(0)

  const currentState = history[historyIndex]
  const shapes = currentState.shapes
  const selectedShapeId = currentState.selectedShapeId

  const updateHistory = useCallback((newState: HistoryState) => {
    setHistory((prev) => {
      // Remove any future history if we're not at the end
      const newHistory = prev.slice(0, historyIndex + 1)
      newHistory.push(newState)

      // Keep history size manageable
      if (newHistory.length > MAX_HISTORY) {
        newHistory.shift()
        return newHistory
      }
      return newHistory
    })
    setHistoryIndex((prev) => Math.min(prev + 1, MAX_HISTORY - 1))
  }, [historyIndex])

  const addShape = useCallback(
    (shape: Omit<Shape, 'id' | 'timestamp'>) => {
      const newShape: Shape = {
        ...shape,
        id: generateId(),
        timestamp: Date.now(),
      }
      updateHistory({
        shapes: [...shapes, newShape],
        selectedShapeId: null,
      })
    },
    [shapes, updateHistory]
  )

  const updateShapes = useCallback(
    (updatedShapes: Shape[]) => {
      updateHistory({
        shapes: updatedShapes,
        selectedShapeId,
      })
    },
    [selectedShapeId, updateHistory]
  )

  const selectShape = useCallback(
    (shapeId: string | null) => {
      updateHistory({
        shapes,
        selectedShapeId: shapeId,
      })
    },
    [shapes, updateHistory]
  )

  const deleteShape = useCallback(
    (shapeId: string) => {
      const newShapes = shapes.filter((s) => s.id !== shapeId)
      updateHistory({
        shapes: newShapes,
        selectedShapeId: null,
      })
    },
    [shapes, updateHistory]
  )

  const undo = useCallback(() => {
    setHistoryIndex((prev) => Math.max(0, prev - 1))
  }, [])

  const redo = useCallback(() => {
    setHistoryIndex((prev) => Math.min(history.length - 1, prev + 1))
  }, [history.length])

  const clearAll = useCallback(() => {
    updateHistory({
      shapes: [],
      selectedShapeId: null,
    })
  }, [updateHistory])

  return {
    shapes,
    selectedShapeId,
    history,
    historyIndex,
    addShape,
    updateShapes,
    selectShape,
    deleteShape,
    undo,
    redo,
    clearAll,
  }
}
