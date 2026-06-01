import React from 'react'
import { Shape } from '../types'

interface SidebarProps {
  selectedShapeId: string | null
  shapes: Shape[]
  updateShapes: (shapes: Shape[]) => void
  opacity: number
  setOpacity: (opacity: number) => void
  fontSizeText: number
  setFontSizeText: (size: number) => void
  fillColor: string
  setFillColor: (color: string) => void
  strokeColor: string
  setStrokeColor: (color: string) => void
}

const Sidebar: React.FC<SidebarProps> = ({
  selectedShapeId,
  shapes,
  updateShapes,
  opacity,
  setOpacity,
  fontSizeText,
  setFontSizeText,
  fillColor,
  setFillColor,
  strokeColor,
  setStrokeColor,
}) => {
  const selectedShape = shapes.find((s) => s.id === selectedShapeId)

  const handleShapeUpdate = (updates: Partial<Shape>) => {
    if (!selectedShapeId) return
    const newShapes = shapes.map((s) =>
      s.id === selectedShapeId ? { ...s, ...updates } : s
    )
    updateShapes(newShapes)
  }

  return (
    <div className="w-64 bg-gray-50 dark:bg-dark-700 border-r border-gray-200 dark:border-dark-600 p-4 overflow-y-auto">
      <h2 className="text-lg font-bold mb-4">Properties</h2>

      {selectedShape ? (
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold mb-2">Shape Type</h3>
            <p className="text-xs text-gray-600 dark:text-gray-400 capitalize">{selectedShape.type}</p>
          </div>

          <div>
            <label className="text-sm font-semibold block mb-2">
              Opacity: {Math.round(selectedShape.opacity * 100)}%
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={selectedShape.opacity}
              onChange={(e) =>
                handleShapeUpdate({ opacity: Number(e.target.value) })
              }
              className="w-full"
            />
          </div>

          <div>
            <label className="text-sm font-semibold block mb-2">Stroke Color</label>
            <input
              type="color"
              value={selectedShape.strokeColor}
              onChange={(e) =>
                handleShapeUpdate({ strokeColor: e.target.value })
              }
              className="w-full h-10 cursor-pointer rounded"
            />
          </div>

          {(selectedShape.type === 'rectangle' ||
            selectedShape.type === 'circle') && (
            <>
              <label className="text-sm font-semibold flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedShape.filled}
                  onChange={(e) =>
                    handleShapeUpdate({ filled: e.target.checked })
                  }
                />
                Filled
              </label>
              {selectedShape.filled && (
                <div>
                  <label className="text-sm font-semibold block mb-2">Fill Color</label>
                  <input
                    type="color"
                    value={selectedShape.fillColor}
                    onChange={(e) =>
                      handleShapeUpdate({ fillColor: e.target.value })
                    }
                    className="w-full h-10 cursor-pointer rounded"
                  />
                </div>
              )}
            </>
          )}

          <div>
            <label className="text-sm font-semibold block mb-2">
              Stroke Width: {selectedShape.strokeWidth}px
            </label>
            <input
              type="range"
              min="1"
              max="20"
              value={selectedShape.strokeWidth}
              onChange={(e) =>
                handleShapeUpdate({ strokeWidth: Number(e.target.value) })
              }
              className="w-full"
            />
          </div>

          {selectedShape.type === 'text' && (
            <>
              <div>
                <label className="text-sm font-semibold block mb-2">
                  Font Size: {selectedShape.fontSize}px
                </label>
                <input
                  type="range"
                  min="8"
                  max="72"
                  value={selectedShape.fontSize || 16}
                  onChange={(e) =>
                    handleShapeUpdate({ fontSize: Number(e.target.value) })
                  }
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm font-semibold block mb-2">Font Color</label>
                <input
                  type="color"
                  value={selectedShape.fontColor || selectedShape.strokeColor}
                  onChange={(e) =>
                    handleShapeUpdate({ fontColor: e.target.value })
                  }
                  className="w-full h-10 cursor-pointer rounded"
                />
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="text-center text-gray-500 dark:text-gray-400">
          <p className="text-sm">Select a shape to edit its properties</p>
        </div>
      )}

      {/* Layers Section */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-dark-600">
        <h3 className="text-sm font-semibold mb-2">Layers ({shapes.length})</h3>
        <div className="space-y-1 max-h-48 overflow-y-auto">
          {shapes.map((shape, idx) => (
            <div
              key={shape.id}
              onClick={() => selectedShapeId === shape.id ? null : null}
              className={`p-2 rounded text-xs cursor-pointer transition-fast ${
                selectedShapeId === shape.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-dark-600 hover:bg-gray-300 dark:hover:bg-dark-500'
              }`}
            >
              Layer {shapes.length - idx}: {shape.type}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Sidebar
