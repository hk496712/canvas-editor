export type Tool = 'pen' | 'line' | 'rectangle' | 'circle' | 'arrow' | 'eraser' | 'select' | 'text'

export interface Point {
  x: number
  y: number
}

export interface Shape {
  id: string
  type: 'freehand' | 'line' | 'rectangle' | 'circle' | 'arrow' | 'text'
  points: Point[] // For freehand, lines, arrows; for shapes stores [start, end]
  strokeColor: string
  fillColor: string
  strokeWidth: number
  filled: boolean
  opacity: number
  text?: string
  fontSize?: number
  fontColor?: string
  timestamp: number
}

export interface DrawingState {
  shapes: Shape[]
  selectedShapeId: string | null
  activeTool: Tool
  strokeColor: string
  fillColor: string
  strokeWidth: number
  fillEnabled: boolean
  gridEnabled: boolean
  snapToGrid: boolean
  opacity: number
  zoom: number
  panX: number
  panY: number
  fontSizeText: number
}

export interface CanvasContextType {
  canvas: HTMLCanvasElement | null
  ctx: CanvasRenderingContext2D | null
}
