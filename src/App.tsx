import React, { useState } from 'react'
import Canvas from './components/Canvas'
import Toolbar from './components/Toolbar'
import Sidebar from './components/Sidebar'
import StatusBar from './components/StatusBar'
import { DrawingState, Tool, Shape } from './types'
import { useDrawingHistory } from './hooks/useDrawingHistory'

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [activeTool, setActiveTool] = useState<Tool>('pen')
  const [strokeColor, setStrokeColor] = useState('#ffffff')
  const [fillColor, setFillColor] = useState('#000000')
  const [strokeWidth, setStrokeWidth] = useState(2)
  const [fillEnabled, setFillEnabled] = useState(false)
  const [gridEnabled, setGridEnabled] = useState(false)
  const [snapToGrid, setSnapToGrid] = useState(false)
  const [opacity, setOpacity] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [panX, setPanX] = useState(0)
  const [panY, setPanY] = useState(0)
  const [fontSizeText, setFontSizeText] = useState(16)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const {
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
  } = useDrawingHistory()

  const drawingState: DrawingState = {
    shapes,
    selectedShapeId,
    activeTool,
    strokeColor,
    fillColor,
    strokeWidth,
    fillEnabled,
    gridEnabled,
    snapToGrid,
    opacity,
    zoom,
    panX,
    panY,
    fontSizeText,
  }

  return (
    <div className={`${isDarkMode ? 'dark' : ''} w-screen h-screen overflow-hidden`}>
      <div className="w-full h-full bg-white dark:bg-dark-900 text-gray-900 dark:text-white flex flex-col">
        {/* Header Toolbar */}
        <Toolbar
          activeTool={activeTool}
          setActiveTool={setActiveTool}
          strokeColor={strokeColor}
          setStrokeColor={setStrokeColor}
          fillColor={fillColor}
          setFillColor={setFillColor}
          strokeWidth={strokeWidth}
          setStrokeWidth={setStrokeWidth}
          fillEnabled={fillEnabled}
          setFillEnabled={setFillEnabled}
          gridEnabled={gridEnabled}
          setGridEnabled={setGridEnabled}
          snapToGrid={snapToGrid}
          setSnapToGrid={setSnapToGrid}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          zoom={zoom}
          setZoom={setZoom}
          undo={undo}
          redo={redo}
          clearAll={clearAll}
          canUndo={historyIndex > 0}
          canRedo={historyIndex < history.length - 1}
          shapes={shapes}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          {sidebarOpen && (
            <Sidebar
              selectedShapeId={selectedShapeId}
              shapes={shapes}
              updateShapes={updateShapes}
              opacity={opacity}
              setOpacity={setOpacity}
              fontSizeText={fontSizeText}
              setFontSizeText={setFontSizeText}
              fillColor={fillColor}
              setFillColor={setFillColor}
              strokeColor={strokeColor}
              setStrokeColor={setStrokeColor}
            />
          )}

          {/* Canvas Area */}
          <div className="flex-1 overflow-auto bg-gray-50 dark:bg-dark-800 relative">
            <Canvas
              drawingState={drawingState}
              addShape={addShape}
              updateShapes={updateShapes}
              selectShape={selectShape}
              deleteShape={deleteShape}
              setCursorPos={setCursorPos}
              setPanX={setPanX}
              setPanY={setPanY}
              setZoom={setZoom}
            />
          </div>
        </div>

        {/* Status Bar */}
        <StatusBar
          cursorPos={cursorPos}
          zoom={zoom}
          activeTool={activeTool}
          shapesCount={shapes.length}
        />
      </div>
    </div>
  )
}

export default App
