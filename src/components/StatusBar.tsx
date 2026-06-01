import React from 'react'
import { Tool } from '../types'

interface StatusBarProps {
  cursorPos: { x: number; y: number }
  zoom: number
  activeTool: Tool
  shapesCount: number
}

const StatusBar: React.FC<StatusBarProps> = ({
  cursorPos,
  zoom,
  activeTool,
  shapesCount,
}) => {
  return (
    <div className="bg-gray-100 dark:bg-dark-700 border-t border-gray-200 dark:border-dark-600 px-4 py-2 flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 h-8">
      <div className="flex items-center gap-4">
        <span>X: {Math.round(cursorPos.x)}, Y: {Math.round(cursorPos.y)}</span>
        <span>Zoom: {Math.round(zoom * 100)}%</span>
        <span>Shapes: {shapesCount}</span>
      </div>
      <div>
        <span className="capitalize">Active Tool: {activeTool}</span>
      </div>
    </div>
  )
}

export default StatusBar
