import React, { useRef } from 'react'
import { X, Download } from 'lucide-react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

interface ExportMenuProps {
  onClose: () => void
}

const ExportMenu: React.FC<ExportMenuProps> = ({ onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Get the canvas element
  const getCanvas = (): HTMLCanvasElement | null => {
    return document.querySelector('canvas')
  }

  const exportAs = async (
    format: 'png' | 'jpeg' | 'webp' | 'pdf'
  ) => {
    const canvas = getCanvas()
    if (!canvas) return

    try {
      if (format === 'pdf') {
        const imgData = canvas.toDataURL('image/png')
        const pdf = new jsPDF({
          orientation: canvas.width > canvas.height ? 'l' : 'p',
          unit: 'px',
          format: [canvas.width, canvas.height],
        })
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height)
        pdf.save('drawing.pdf')
      } else {
        const link = document.createElement('a')
        link.href = canvas.toDataURL(`image/${format}`)
        link.download = `drawing.${format}`
        link.click()
      }
      onClose()
    } catch (error) {
      console.error('Export failed:', error)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-dark-800 rounded-lg shadow-xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Export Drawing</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 dark:hover:bg-dark-700 rounded"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => exportAs('png')}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-fast flex items-center justify-center gap-2"
          >
            <Download size={18} />
            Export as PNG
          </button>
          <button
            onClick={() => exportAs('jpeg')}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded transition-fast flex items-center justify-center gap-2"
          >
            <Download size={18} />
            Export as JPEG
          </button>
          <button
            onClick={() => exportAs('webp')}
            className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-4 rounded transition-fast flex items-center justify-center gap-2"
          >
            <Download size={18} />
            Export as WebP
          </button>
          <button
            onClick={() => exportAs('pdf')}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded transition-fast flex items-center justify-center gap-2"
          >
            <Download size={18} />
            Export as PDF
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExportMenu
