# Canvas Editor - Advanced Drawing Application

A production-ready, fully-featured React drawing web application built with TypeScript, Tailwind CSS, and HTML5 Canvas API.

## Features

### Core Drawing Engine
- 🖌️ **Freehand Drawing** - Smooth drawing with anti-aliasing
- 📐 **Shapes** - Lines, rectangles, circles, and arrows
- 🎨 **Color System** - Adjustable stroke and fill colors with color picker
- ✏️ **Stroke Control** - Adjustable stroke width (1-20px) with slider
- 🗑️ **Eraser Tool** - Accurately removes strokes and shapes
- ↩️ **Undo/Redo** - Deep history state management (up to 100 actions)
- 🧹 **Clear Canvas** - Clear all shapes with confirmation dialog

### Advanced Tools & Interactions
- 🖱️ **Selection/Move Tool** - Click, drag, and move existing shapes
- 🔄 **Resize Shapes** - Resize rectangles with handles
- 📝 **Text Tool** - Add text anywhere on canvas with adjustable font size
- 🔍 **Zoom & Pan** - Zoom in/out, pan with mouse wheel and space+drag
- 📊 **Grid System** - Toggle grid lines and snap-to-grid functionality

### UI/UX & Design
- 🎨 **Dark/Light Mode** - Toggle between themes
- 🧭 **Floating Toolbar** - Fixed toolbar with organized tools and controls
- 📋 **Properties Sidebar** - Collapsible sidebar for shape properties
- 📊 **Status Bar** - Real-time cursor position, zoom level, and shape count
- 📱 **Responsive Design** - Mobile-friendly interface

### File Management & Export
- 💾 **Multiple Export Formats**
  - PNG (lossless)
  - JPEG (lossy, smaller file size)
  - WebP (modern format)
  - PDF (vector-friendly)
- 📁 **Save Projects** - Export drawing state as JSON
- 📂 **Load Projects** - Import JSON files to resume editing with full history

## Installation

### Prerequisites
- Node.js 16+
- npm or yarn

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/canvas-editor.git
cd canvas-editor

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Canvas.tsx           # Main canvas component
│   ├── Toolbar.tsx          # Drawing tools toolbar
│   ├── Sidebar.tsx          # Properties sidebar
│   ├── StatusBar.tsx        # Status information
│   ├── ExportMenu.tsx       # Export dialog
│   └── ProjectManager.tsx   # Save/Load projects
├── hooks/
│   ├── useDrawingHistory.ts # History state management
│   └── useCanvasDrawing.ts  # Canvas drawing logic
├── utils/
│   ├── helpers.ts           # Utility functions
│   └── canvasRender.ts      # Canvas rendering functions
├── types/
│   └── index.ts             # TypeScript type definitions
├── App.tsx                  # Main application component
└── index.css                # Global styles
```

## Usage

### Drawing
1. Select a tool from the toolbar (Pen, Line, Rectangle, Circle, Arrow, Text)
2. Adjust stroke color, fill color, and stroke width
3. Click and drag on the canvas to draw

### Editing
1. Use the **Select** tool to select shapes
2. Drag to move, or use handles to resize
3. Properties sidebar shows shape details
4. Edit properties in real-time

### Navigation
- **Zoom**: Use mouse wheel or +/- buttons
- **Pan**: Hold space and drag with mouse
- **Grid**: Toggle grid and enable snap-to-grid

### File Management
- **Export**: Click Export button to download as PNG, JPEG, WebP, or PDF
- **Save Project**: Save drawing state as JSON file
- **Load Project**: Load previously saved JSON files

### Keyboard Shortcuts
- `Space + Drag`: Pan canvas
- `Ctrl+Z` / `Cmd+Z`: Undo (use buttons in toolbar)
- `Ctrl+Y` / `Cmd+Y`: Redo (use buttons in toolbar)

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **HTML5 Canvas API** - Drawing engine
- **Lucide React** - Icon library
- **html2canvas** - Canvas to image conversion
- **jsPDF** - PDF export functionality

## Performance Optimizations

- Efficient canvas rendering with context caching
- Optimized history state management with limited history buffer
- Smooth line rendering using Catmull-Rom spline interpolation
- Memoized event handlers to prevent unnecessary re-renders
- Canvas transformations for zoom and pan without redrawing

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## Features Coming Soon

- [ ] Layers panel with visibility toggle
- [ ] Shape duplication and grouping
- [ ] Text formatting (bold, italic, font families)
- [ ] Custom brush styles
- [ ] Shape presets and templates
- [ ] Collaborative drawing (WebSocket)
- [ ] Keyboard shortcuts customization

## License

MIT License - feel free to use this project for personal and commercial purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

If you encounter any issues or have suggestions, please open an issue on GitHub.

---

**Made with ❤️ using React and Canvas API**
