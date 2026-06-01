import React, { useState } from 'react'
import {
  Pen,
  Minus,
  Square,
  Circle,
  ArrowRight,
  Eraser,
  Cursor,
  Type,
  ZoomIn,
  ZoomOut,
  Grid3x3,
  RotateCcw,
  RotateCw,
  Trash2,
  Download,
  Upload,
  Moon,
  Sun,
  Menu,
  X,
} from 'lucide-react'
import { Tool, Shape } from '../types'
import ExportMenu from './ExportMenu'
import ProjectManager from './ProjectManager'

interface ToolbarProps {
  activeTool: Tool
  setActiveTool: (tool: Tool) => void
  strokeColor: string
  setStrokeColor: (color: string) => void
  fillColor: string
  setFillColor: (color: string) => void
  strokeWidth: number
  setStrokeWidth: (width: number) => void
  fillEnabled: boolean
  setFillEnabled: (enabled: boolean) => void
  gridEnabled: boolean
  setGridEnabled: (enabled: boolean) => void
  snapToGrid: boolean
  setSnapToGrid: (enabled: boolean) => void
  isDarkMode: boolean
  setIsDarkMode: (dark: boolean) => void
  zoom: number
  setZoom: (zoom: number) => void
  undo: () => void
  redo: () => void
  clearAll: () => void
  canUndo: boolean
  canRedo: boolean
  shapes: Shape[]
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

const Toolbar: React.FC<ToolbarProps> = ({
  activeTool,
  setActiveTool,
  strokeColor,
  setStrokeColor,
  fillColor,
  setFillColor,
  strokeWidth,
  setStrokeWidth,
  fillEnabled,
  setFillEnabled,
  gridEnabled,
  setGridEnabled,
  snapToGrid,
  setSnapToGrid,
  isDarkMode,
  setIsDarkMode,
  zoom,
  setZoom,
  undo,
  redo,
  clearAll,
  canUndo,
  canRedo,
  shapes,
  sidebarOpen,
  setSidebarOpen,
}) => {
  const [showExport, setShowExport] = useState(false)
  const [showProject, setShowProject] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const tools: { id: Tool; icon: React.ComponentType<any>; label: string }[] = [
    { id: 'pen', icon: Pen, label: 'Pen' },
    { id: 'line', icon: Minus, label: 'Line' },
    { id: 'rectangle', icon: Square, label: 'Rectangle' },
    { id: 'circle', icon: Circle, label: 'Circle' },
    { id: 'arrow', icon: ArrowRight, label: 'Arrow' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'eraser', icon: Eraser, label: 'Eraser' },
    { id: 'select', icon: Cursor, label: 'Select' },
  ]

  const colors = ['#ffffff', '#000000', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff']

  const ToolButton = ({ tool }: { tool: (typeof tools)[0] }) => {
    const Icon = tool.icon
    return (
      <button
        onClick={() => setActiveTool(tool.id)}
        className={`p-2 rounded transition-fast ${
          activeTool === tool.id
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 dark:bg-dark-700 hover:bg-gray-300 dark:hover:bg-dark-600'
        }`}
        title={tool.label}
      >
        <Icon size={20} />
      </button>
    )
  }

  return (
    <>
      <div className="bg-white dark:bg-dark-800 border-b border-gray-200 dark:border-dark-700 p-3 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-3">
          {/* Tools Section */}
          <div className="flex items-center gap-2 overflow-x-auto">
            <h1 className="text-lg font-bold whitespace-nowrap hidden sm:inline">Canvas Editor</h1>
            <div className="hidden sm:flex items-center gap-1 border-l border-gray-300 dark:border-dark-600 pl-2">
              {tools.map((tool) => (
                <ToolButton key={tool.id} tool={tool} />
              ))}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="sm:hidden p-2 rounded bg-gray-200 dark:bg-dark-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Drawing Options */}
          <div className="hidden sm:flex items-center gap-3 border-l border-gray-300 dark:border-dark-600 pl-3">
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold">Stroke:</label>
              <input
                type="color"
                value={strokeColor}
                onChange={(e) => setStrokeColor(e.target.value)}
                className="w-8 h-8 cursor-pointer rounded"
                title="Stroke Color"
              />
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold">Fill:</label>
              <input
                type="color"
                value={fillColor}
                onChange={(e) => setFillColor(e.target.value)}
                className="w-8 h-8 cursor-pointer rounded"
                title="Fill Color"
                disabled={!fillEnabled}
              />
              <input
                type="checkbox"
                checked={fillEnabled}
                onChange={(e) => setFillEnabled(e.target.checked)}
                className="cursor-pointer"
                title="Enable Fill"
              />
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold">Width:</label>
              <input
                type="range"
                min="1"
                max="20"
                value={strokeWidth}
                onChange={(e) => setStrokeWidth(Number(e.target.value))}
                className="w-20"
                title="Stroke Width"
              />
              <span className="text-xs w-6">{strokeWidth}</span>
            </div>
          </div>

          {/* View Controls */}
          <div className="hidden sm:flex items-center gap-2 border-l border-gray-300 dark:border-dark-600 pl-3">
            <button
              onClick={() => setZoom(Math.max(0.1, zoom - 0.1))}
              className="p-2 rounded bg-gray-200 dark:bg-dark-700 hover:bg-gray-300 dark:hover:bg-dark-600"
              title="Zoom Out"
            >
              <ZoomOut size={18} />
            </button>
            <span className="text-xs font-semibold w-12 text-center">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoom(Math.min(5, zoom + 0.1))}
              className="p-2 rounded bg-gray-200 dark:bg-dark-700 hover:bg-gray-300 dark:hover:bg-dark-600"
              title="Zoom In"
            >
              <ZoomIn size={18} />
            </button>
          </div>

          {/* Grid & Grid Snap */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => setGridEnabled(!gridEnabled)}
              className={`p-2 rounded transition-fast ${
                gridEnabled
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-dark-700 hover:bg-gray-300 dark:hover:bg-dark-600'
              }`}
              title="Toggle Grid"
            >
              <Grid3x3 size={18} />
            </button>
            <label className="text-xs flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={snapToGrid}
                onChange={(e) => setSnapToGrid(e.target.checked)}
                disabled={!gridEnabled}
              />
              Snap
            </label>
          </div>

          {/* History & Actions */}
          <div className="hidden sm:flex items-center gap-2 border-l border-gray-300 dark:border-dark-600 pl-3">
            <button
              onClick={undo}
              disabled={!canUndo}
              className="p-2 rounded bg-gray-200 dark:bg-dark-700 hover:bg-gray-300 dark:hover:bg-dark-600 disabled:opacity-50"
              title="Undo"
            >
              <RotateCcw size={18} />
            </button>
            <button
              onClick={redo}
              disabled={!canRedo}
              className="p-2 rounded bg-gray-200 dark:bg-dark-700 hover:bg-gray-300 dark:hover:bg-dark-600 disabled:opacity-50"
              title="Redo"
            >
              <RotateCw size={18} />
            </button>
            <button
              onClick={() => clearAll()}
              className="p-2 rounded bg-red-500 hover:bg-red-600 text-white transition-fast"
              title="Clear Canvas"
            >
              <Trash2 size={18} />
            </button>
          </div>

          {/* File & Theme */}
          <div className="flex items-center gap-2 border-l border-gray-300 dark:border-dark-600 pl-3">
            <button
              onClick={() => setShowExport(true)}
              className="p-2 rounded bg-green-500 hover:bg-green-600 text-white transition-fast hidden sm:inline"
              title="Export"
            >
              <Download size={18} />
            </button>
            <button
              onClick={() => setShowProject(true)}
              className="p-2 rounded bg-purple-500 hover:bg-purple-600 text-white transition-fast hidden sm:inline"
              title="Project Manager"
            >
              <Upload size={18} />
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded bg-gray-200 dark:bg-dark-700 hover:bg-gray-300 dark:hover:bg-dark-600 hidden sm:inline"
              title="Toggle Sidebar"
            >
              <Menu size={18} />
            </button>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded bg-yellow-500 hover:bg-yellow-600 text-white transition-fast"
              title="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-gray-100 dark:bg-dark-700 border-b border-gray-200 dark:border-dark-600 p-3">
          <div className="grid grid-cols-4 gap-2 mb-3">
            {tools.map((tool) => (
              <ToolButton key={tool.id} tool={tool} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={undo}
              disabled={!canUndo}
              className="p-2 rounded bg-gray-200 dark:bg-dark-600 disabled:opacity-50 text-sm"
              title="Undo"
            >
              Undo
            </button>
            <button
              onClick={redo}
              disabled={!canRedo}
              className="p-2 rounded bg-gray-200 dark:bg-dark-600 disabled:opacity-50 text-sm"
              title="Redo"
            >
              Redo
            </button>
            <button
              onClick={() => setShowExport(true)}
              className="p-2 rounded bg-green-500 text-white text-sm"
              title="Export"
            >
              Export
            </button>
            <button
              onClick={() => setShowProject(true)}
              className="p-2 rounded bg-purple-500 text-white text-sm"
              title="Project Manager"
            >
              Project
            </button>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {showExport && (
        <ExportMenu onClose={() => setShowExport(false)} />
      )}

      {/* Project Manager Modal */}
      {showProject && (
        <ProjectManager onClose={() => setShowProject(false)} shapes={shapes} />
      )}
    </>
  )
}

export default Toolbar
