import React, { useRef } from 'react'
import { X, Download, Upload } from 'lucide-react'
import { Shape } from '../types'

interface ProjectManagerProps {
  onClose: () => void
  shapes: Shape[]
}

const ProjectManager: React.FC<ProjectManagerProps> = ({ onClose, shapes }) => {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const saveProject = () => {
    const projectData = {
      version: '1.0',
      timestamp: new Date().toISOString(),
      shapes,
    }
    const json = JSON.stringify(projectData, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `drawing_${Date.now()}.json`
    link.click()
    URL.revokeObjectURL(url)
    onClose()
  }

  const loadProject = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        const projectData = JSON.parse(content)
        // In a real app, you'd dispatch an action to load the shapes
        console.log('Project loaded:', projectData)
        alert('Project loaded! (Note: This demo requires app state management to fully load)')
        onClose()
      } catch (error) {
        console.error('Failed to load project:', error)
        alert('Failed to load project file')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-dark-800 rounded-lg shadow-xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Project Manager</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 dark:hover:bg-dark-700 rounded"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-3">
          <button
            onClick={saveProject}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-fast flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={shapes.length === 0}
          >
            <Download size={18} />
            Save Project as JSON
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded transition-fast flex items-center justify-center gap-2"
          >
            <Upload size={18} />
            Load Project from JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                loadProject(e.target.files[0])
              }
            }}
            className="hidden"
          />
        </div>

        <div className="mt-4 p-3 bg-gray-100 dark:bg-dark-700 rounded text-xs text-gray-600 dark:text-gray-400">
          <p className="font-semibold mb-1">Info:</p>
          <p>
            Current project has <strong>{shapes.length}</strong> shape(s).
            Save your work to a JSON file and load it back later.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProjectManager
