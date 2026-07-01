export default function Settings({ theme, toggleTheme, colorblindMode, toggleColorblindMode, hardMode, toggleHardMode, isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg p-6 w-80 shadow-lg"
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4">Settings</h2>

        <div className="flex items-center justify-between mb-4">
          <span>Dark Mode</span>
          <button
            onClick={toggleTheme}
            className={`w-12 h-6 rounded-full flex items-center px-1 transition-colors ${
              theme === "dark" ? "bg-blue-600 justify-end" : "bg-gray-300 justify-start"
            }`}
          >
            <div className="w-4 h-4 bg-white rounded-full" />
          </button>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span>Colorblind Mode</span>
          <button
            onClick={toggleColorblindMode}
            className={`w-12 h-6 rounded-full flex items-center px-1 transition-colors ${
              colorblindMode ? "bg-blue-600 justify-end" : "bg-gray-300 justify-start"
            }`}
          >
            <div className="w-4 h-4 bg-white rounded-full" />
          </button>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span>Hard Mode</span>
          <button
            onClick={toggleHardMode}
            className={`w-12 h-6 rounded-full flex items-center px-1 transition-colors ${
              hardMode ? "bg-blue-600 justify-end" : "bg-gray-300 justify-start"
            }`}
          >
            <div className="w-4 h-4 bg-white rounded-full" />
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-2 w-full border rounded py-1.5 text-sm"
        >
          Close
        </button>
      </div>
    </div>
  )
}